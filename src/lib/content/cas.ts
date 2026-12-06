// Adaptateur de contenu : les pages n'appellent que ces fonctions.
// Passer de la voie A à la voie B = remplacer l'implémentation par celle de src/lib/wix/cas.wix.ts.example.
import { getCollection, getEntry, render } from 'astro:content';

export interface CaseStudySummary {
  slug: string;
  title: string;
  client: string;
  sector: string;
  summary: string;
  conceptual: boolean;
}

export async function listCaseStudies(): Promise<CaseStudySummary[]> {
  const entries = await getCollection('cas');
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map((e) => ({
      slug: e.id,
      title: e.data.title,
      client: e.data.client,
      sector: e.data.sector,
      summary: e.data.summary,
      conceptual: e.data.conceptual,
    }));
}

export async function getCaseStudy(slug: string) {
  const entry = await getEntry('cas', slug);
  if (!entry) return undefined;
  const { Content } = await render(entry);
  return { ...entry.data, slug, Content };
}
