export type Project = {
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  demo?: string;
  source?: string;
};

export const projects: Project[] = [
  {
    name: 'Allowlist Ledger',
    category: 'Web3 · Dashboard',
    description:
      'A private Web3 dashboard for keeping wallets, projects, allowlist eligibility, and mint schedules organized in one place.',
    image: 'assets/allowlist-ledger.png',
    imageAlt: 'Allowlist Ledger sign-in page showing its wallet, eligibility, mint sync, and sharing features',
    demo: 'https://allowlist-ledger.vercel.app/',
  },
  {
    name: 'High Fashion',
    category: 'E-commerce · Fashion',
    description:
      'A fashion storefront featuring seasonal campaigns, product browsing, and a bold visual direction for the High Fashion brand.',
    image: 'assets/highfashion.png',
    imageAlt: 'High Fashion storefront with a seasonal campaign and shopping navigation',
    demo: 'https://highfashion-2.onrender.com/',
  },
  {
    name: 'Note-Keeper',
    category: 'Full stack · Productivity',
    description:
      'A note-taking app for creating, editing, and organizing notes in a focused interface, built with React and Node.js.',
    image: 'assets/Note_keeper.png',
    imageAlt: 'Preview of the Note-Keeper app',
    source: 'https://github.com/militeriann',
  },
  {
    name: 'Weather App',
    category: 'Backend · API integration',
    description:
      'A weather app project exploring external API requests and presenting weather information through a straightforward interface.',
    image: 'assets/project7.jpg',
    imageAlt: 'Preview image from the Weather App project',
    source: 'https://github.com/militeriann',
  },
  {
    name: 'Huddle landing page',
    category: 'Frontend · Responsive web',
    description:
      'A responsive landing page built to practice clear hierarchy, flexible layouts, and a consistent experience across screen sizes.',
    image: 'assets/huddle.png',
    imageAlt: 'Preview of the Huddle landing page',
    demo: 'https://militeriann.github.io/Huddle-Landing-Page/',
    source: 'https://github.com/Militeriann/Huddle-Landing-Page',
  },
];
