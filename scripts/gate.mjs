#!/usr/bin/env node
// Gestion des gates de production JHD Kreativ.
//
//   npm run gate -- status                     état de toutes les gates
//   npm run gate -- next                       prochaine phase à ouvrir
//   npm run gate -- check G3                   contrôles automatiques de la gate (code 1 si échec)
//   npm run gate -- start G3                   passe la gate « En cours » (vérifie la gate d'entrée)
//   npm run gate -- submit G3                  contrôles OK → « En attente de validation »
//   npm run gate -- validate G3 --by "Client" [--proof "..."] [--hours 4] [--notes "..."]
//   npm run gate -- reopen G3 --reason "..."   rouvre la gate et toutes les gates validées après elle
//   npm run gate -- na G6 --reason "voie C"    gate non applicable
//
// Règle : `validate` n'est lancé qu'après la phrase « GATE Gn VALIDÉE » écrite par Jean-hugues.
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const GATES_FILE = join(process.cwd(), 'docs', 'gates.md');
const ORDER = ['G0', 'G1', 'G2', 'G3', 'G4a', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9'];
const PHASE_OF = { G0: 'P0', G1: 'P1', G2: 'P2', G3: 'P3', G4a: 'P4', G4: 'P4', G5: 'P5', G6: 'P6', G7: 'P7', G8: 'P8', G9: 'P9' };
const PLACEHOLDERS = [/\[À CONFIRMER[^\]]*\]/, /\[PREUVE À FOURNIR[^\]]*\]/, /\{\{[A-Z_0-9]+\}\}/, /\bTODO\b/, /lorem ipsum/i];

// Livrables et contrôles par gate. minLines = lignes de contenu réel ajoutées au modèle (hors titres, commentaires, lignes vides).
const RULES = {
  G0: { files: [{ path: 'docs/BRIEF.md', minLines: 25 }] },
  G1: { files: [{ path: 'docs/SITEMAP.md', minLines: 25 }] },
  G2: { files: [{ path: 'docs/ARCHITECTURE.md', minLines: 20 }] },
  G3: { files: [{ path: 'docs/CONTENT.md', minLines: 40 }] },
  G4a: { files: [{ path: 'design/stitch/directions.md', minLines: 15 }] },
  G4: { images: 'design/stitch' },
  G5: { files: [{ path: 'docs/DESIGN.md', minLines: 30 }], tokens: true },
  G6: { build: true },
  G7: { build: true, tests: true },
  G8: { files: [{ path: 'docs/RECETTE.md', minLines: 20 }], build: true, tests: true },
  G9: { files: [{ path: 'docs/GUIDE-CLIENT.md', minLines: 15 }, { path: 'docs/PV-LIVRAISON.md', minLines: 10 }] },
};

const args = process.argv.slice(2);
const [command = 'status', gateArg] = args;
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 ? args[i + 1] : undefined;
};
const today = () => new Date().toISOString().slice(0, 10);

// ---------- lecture / écriture de docs/gates.md ----------
async function load() {
  if (!existsSync(GATES_FILE)) fail(`Fichier introuvable : docs/gates.md`);
  const text = await readFile(GATES_FILE, 'utf8');
  const lines = text.split('\n');
  const rows = new Map();
  lines.forEach((line, index) => {
    const m = line.match(/^\|\s*(G\d+a?)\s*\|/);
    if (!m) return;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    const [gate, phase, statut, par, date, preuve, reserves, heures] = cells;
    rows.set(gate, { gate, phase, statut, par, date, preuve, reserves, heures, index });
  });
  return { text, lines, rows };
}

async function save(state, historyLine) {
  for (const row of state.rows.values()) {
    state.lines[row.index] = `| ${[row.gate, row.phase, row.statut, row.par, row.date, row.preuve, row.reserves, row.heures].map((c) => c ?? '').join(' | ')} |`;
  }
  let out = state.lines.join('\n');
  if (historyLine) out = out.replace(/\s*$/, `\n- ${historyLine}\n`);
  await writeFile(GATES_FILE, out);
}

function fail(msg) {
  console.error(`✗ ${msg}`);
  process.exit(1);
}

function previousGate(state, gate) {
  const i = ORDER.indexOf(gate);
  for (let j = i - 1; j >= 0; j--) {
    const row = state.rows.get(ORDER[j]);
    if (row && row.statut !== 'N/A') return row;
  }
  return null;
}

function requireGate(state, gate) {
  if (!gate || !ORDER.includes(gate)) fail(`Gate inconnue : ${gate ?? '(aucune)'}. Gates : ${ORDER.join(', ')}`);
  const row = state.rows.get(gate);
  if (!row) fail(`${gate} absente de docs/gates.md`);
  return row;
}

// ---------- contrôles automatiques ----------
function contentLines(text) {
  return text
    .replace(/<!--[\s\S]*?-->/g, '')
    .split('\n')
    .filter((l) => l.trim() && !/^#{1,6}\s/.test(l.trim()) && !/^\|?\s*-{3,}/.test(l.trim()) && !/^\|(\s*\|)+$/.test(l.trim()));
}

function run(cmd) {
  console.log(`  → ${cmd}`);
  const r = spawnSync(cmd, { shell: true, stdio: 'inherit' });
  return r.status === 0;
}

async function check(gate) {
  const rules = RULES[gate];
  const problems = [];
  const ok = [];

  for (const f of rules.files ?? []) {
    const path = join(process.cwd(), f.path);
    if (!existsSync(path)) {
      problems.push(`${f.path} absent`);
      continue;
    }
    const text = await readFile(path, 'utf8');
    // Seules comptent les lignes ajoutées par rapport au modèle d'origine (.jhd/templates/), s'il existe.
    const tplPath = join(process.cwd(), '.jhd', 'templates', f.path.split('/').pop());
    const tplLines = existsSync(tplPath) ? new Set((await readFile(tplPath, 'utf8')).split('\n').map((l) => l.trim())) : new Set();
    const n = contentLines(text).filter((l) => !tplLines.has(l.trim())).length;
    if (n < f.minLines) problems.push(`${f.path} : ${n} lignes de contenu (minimum ${f.minLines}) — modèle encore vide ?`);
    else ok.push(`${f.path} : ${n} lignes de contenu`);
    text.split('\n').forEach((line, i) => {
      if (tplLines.has(line.trim())) return; // consigne du modèle, pas du contenu
      for (const re of PLACEHOLDERS) {
        if (re.test(line)) problems.push(`${f.path}:${i + 1} marqueur non résolu « ${line.match(re)[0]} »`);
      }
    });
  }

  if (rules.images) {
    const dir = join(process.cwd(), rules.images);
    const files = existsSync(dir) ? (await readdir(dir)).filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f)) : [];
    if (files.length < 2) problems.push(`${rules.images} : ${files.length} capture(s) de maquette (minimum 2 : desktop et mobile)`);
    else ok.push(`${rules.images} : ${files.length} captures`);
  }

  if (rules.tokens) {
    const path = join(process.cwd(), 'src/styles/tokens.css');
    const css = existsSync(path) ? await readFile(path, 'utf8') : '';
    const empty = [...css.matchAll(/(--[\w-]+)\s*:\s*;/g)].map((m) => m[1]);
    if (!css) problems.push('src/styles/tokens.css absent');
    else if (empty.length) problems.push(`tokens.css : tokens sans valeur → ${empty.join(', ')}`);
    else ok.push('tokens.css : tous les tokens ont une valeur');
    const hardcoded = await findHardcodedValues();
    if (hardcoded.length) problems.push(`Valeurs en dur hors tokens :\n      ${hardcoded.slice(0, 10).join('\n      ')}`);
    else ok.push('Aucune couleur en dur dans src/components et src/layouts');
  }

  if (rules.build) {
    if (run('npm run build --silent')) ok.push('Build Astro sans erreur');
    else problems.push('Build Astro en échec');
  }
  if (rules.tests && !problems.some((p) => p.startsWith('Build'))) {
    if (run('npx playwright test --reporter=line')) ok.push('Tests Playwright + axe verts (375 / 768 / 1440)');
    else problems.push('Tests Playwright en échec (rapport : npx playwright show-report)');
  }

  console.log(`\nContrôles automatiques ${gate} (${PHASE_OF[gate]})`);
  ok.forEach((l) => console.log(`  ✓ ${l}`));
  problems.forEach((l) => console.log(`  ✗ ${l}`));
  console.log(
    problems.length
      ? `\n${problems.length} point(s) bloquant(s). La gate ne peut pas être soumise.`
      : `\nContrôles automatiques OK. Reste la checklist humaine du prompt ${PHASE_OF[gate]}.`,
  );
  return problems.length === 0;
}

async function findHardcodedValues() {
  const hits = [];
  const walk = async (dir) => {
    if (!existsSync(dir)) return;
    for (const name of await readdir(dir)) {
      const p = join(dir, name);
      if ((await stat(p)).isDirectory()) await walk(p);
      else if (/\.(astro|css)$/.test(name) && !p.endsWith('tokens.css')) {
        const lines = (await readFile(p, 'utf8')).split('\n');
        lines.forEach((line, i) => {
          if (/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(line) && !/^\s*(\/\/|\*|<!--)/.test(line)) {
            hits.push(`${p.replace(process.cwd() + '/', '')}:${i + 1}`);
          }
        });
      }
    }
  };
  await walk(join(process.cwd(), 'src/components'));
  await walk(join(process.cwd(), 'src/layouts'));
  return hits;
}

// ---------- commandes ----------
const state = await load();

switch (command) {
  case 'status': {
    console.log('\nGate  Phase                              Statut                     Validée par   Date');
    for (const g of ORDER) {
      const r = state.rows.get(g);
      if (!r) continue;
      console.log(`${g.padEnd(5)} ${r.phase.padEnd(34)} ${r.statut.padEnd(26)} ${(r.par || '').padEnd(13)} ${r.date || ''}`);
    }
    break;
  }
  case 'next': {
    const next = ORDER.map((g) => state.rows.get(g)).find((r) => r && !['Validée', 'N/A'].includes(r.statut));
    if (!next) console.log('Toutes les gates sont validées. Projet livré.');
    else console.log(`Prochaine gate : ${next.gate} — ${next.phase} (statut : ${next.statut}). Prompt : prompts/${PHASE_OF[next.gate]}-*.md`);
    break;
  }
  case 'check': {
    requireGate(state, gateArg);
    process.exit((await check(gateArg)) ? 0 : 1);
  }
  case 'start': {
    const row = requireGate(state, gateArg);
    const prev = previousGate(state, gateArg);
    if (prev && prev.statut !== 'Validée') fail(`Gate d'entrée ${prev.gate} non validée (statut : ${prev.statut}). Phase ${PHASE_OF[gateArg]} bloquée.`);
    row.statut = 'En cours';
    await save(state, `${today()} · ${gateArg} · En cours`);
    console.log(`✓ ${gateArg} en cours. Prompt : prompts/${PHASE_OF[gateArg]}-*.md`);
    break;
  }
  case 'submit': {
    const row = requireGate(state, gateArg);
    if (!(await check(gateArg))) process.exit(1);
    row.statut = 'En attente de validation';
    await save(state, `${today()} · ${gateArg} · Soumise à validation`);
    console.log(`✓ ${gateArg} soumise. Attendre « GATE ${gateArg} VALIDÉE » de ${row.par || 'Jean-hugues'}.`);
    break;
  }
  case 'validate': {
    const row = requireGate(state, gateArg);
    const by = flag('by');
    if (!by) fail('Préciser qui valide : --by "Jean-hugues" ou --by "Client (nom)"');
    const prev = previousGate(state, gateArg);
    if (prev && prev.statut !== 'Validée') fail(`Impossible : la gate précédente ${prev.gate} n'est pas validée.`);
    if (!(await check(gateArg))) fail(`Contrôles automatiques en échec : ${gateArg} non validée.`);
    Object.assign(row, {
      statut: 'Validée',
      par: by,
      date: today(),
      preuve: flag('proof') ?? row.preuve,
      reserves: flag('notes') ?? row.reserves,
      heures: flag('hours') ?? row.heures,
    });
    await save(state, `${today()} · ${gateArg} · Validée par ${by}${flag('notes') ? ` · réserves : ${flag('notes')}` : ''}`);
    console.log(`✓ ${gateArg} validée par ${by}. Phase suivante ouverte.`);
    break;
  }
  case 'reopen': {
    requireGate(state, gateArg);
    const reason = flag('reason');
    if (!reason) fail('Préciser le motif : --reason "..."');
    const from = ORDER.indexOf(gateArg);
    const reopened = [];
    for (const g of ORDER.slice(from)) {
      const r = state.rows.get(g);
      if (r && (g === gateArg || ['Validée', 'En cours', 'En attente de validation'].includes(r.statut))) {
        r.statut = 'Rouverte';
        reopened.push(g);
      }
    }
    await save(state, `${today()} · ${reopened.join(', ')} · Rouverte(s) · ${reason}`);
    console.log(`✓ Gates rouvertes : ${reopened.join(', ')}`);
    break;
  }
  case 'na': {
    const row = requireGate(state, gateArg);
    row.statut = 'N/A';
    row.reserves = flag('reason') ?? row.reserves;
    await save(state, `${today()} · ${gateArg} · Non applicable · ${flag('reason') ?? ''}`);
    console.log(`✓ ${gateArg} marquée non applicable.`);
    break;
  }
  default:
    fail(`Commande inconnue : ${command}. Commandes : status, next, check, start, submit, validate, reopen, na`);
}
