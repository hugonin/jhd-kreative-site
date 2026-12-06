// Données du site : remplies en P3 à partir de docs/CONTENT.md.
export const site = {
  name: 'JHD Kreativ',
  locale: 'fr_FR',
  lang: 'fr',
  defaultDescription: 'Description par défaut à remplacer en P3.',
  contactEmail: 'contact@exemple.fr',
  nav: [
    { label: 'Accueil', href: '/' },
    { label: 'Études de cas', href: '/cas/' },
  ],
  primaryCta: { label: 'Prendre rendez-vous', href: '/#contact' },
  legal: [
    { label: 'Mentions légales', href: '/mentions-legales/' },
  ],
} as const;
