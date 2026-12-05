export const SITE = {
  name: 'Stéphane AHOLOU-BAH',
  shortName: 'S.A-B',
  role: 'AI Scientist · Aspiring Researcher',
  tagline:
    "I believe in an AI that is useful and responsible — designed for the realities and contexts that technology too often overlooks.",
  url: 'https://stephanebah.github.io',
  email: 'stephane.ahbah@gmail.com',
  location: 'Cotonou, Bénin',
  cv: '/assets/AHOLOU-BAH_Stéphane_CV.pdf',
  social: {
    github: 'https://github.com/StephaneBah',
    linkedin: 'https://linkedin.com/in/stephanebah',
  },
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/publications', label: 'Publications' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
];

export const CATEGORY_LABELS: Record<string, string> = {
  nlp: 'NLP',
  ml: 'Machine Learning',
  cv: 'Vision',
  speech: 'Speech',
  opt: 'Optimisation',
  ds: 'Data Science',
  web: 'Web',
  other: 'Other',
};
