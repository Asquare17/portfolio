/**
 * Everything the site says about me lives in this file.
 * Edit a value, save, and the site updates. No other file needs to change.
 * Anything with `show: false` stays hidden until it is ready. Search for "TODO".
 */

export type Mark = '!' | '!!';

export interface SectionMeta {
  no: string; // the notation part, shown in red
  label: string; // the chess name of the section
  heading: string; // the plain-English heading a recruiter reads
}
export interface Link {
  label: string;
  href: string;
  show: boolean;
}
export interface Highlight {
  text: string;
  mark?: Mark;
}
export interface Move {
  notation: string;
  role: string;
  company: string;
  note?: string;
  period: string;
  highlights: Highlight[];
}
export interface Game {
  title: string;
  featured?: boolean;
  position: string;
  plan: string;
  result: { stat?: string; text: string; mark?: Mark };
  stack: string[];
  links: Link[];
  note?: string;
}
export interface Player {
  number: number;
  role: string;
  tools: string[];
  captain?: boolean;
}
export interface Line {
  name: string;
  job: string;
  players: Player[];
}
export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  headline: string;
  oneLiner: string;
  location: string;
  availability: string;
  meta: { title: string; description: string };
  cv: Link;
  photo: { src: string; alt: string; show: boolean };
  marks: Record<Mark, string>;
  sections: Record<
    'hero' | 'about' | 'experience' | 'projects' | 'knowledge' | 'skills' | 'offBoard' | 'blog' | 'contact',
    SectionMeta
  >;
  about: {
    lead: string;
    paragraphs: string[];
    thinking: { label: string; text: string };
    stats: { value: string; label: string; mark?: Mark }[];
  };
  experience: Move[];
  education: string;
  projects: Game[];
  repertoire: { title: string; text: string }[];
  xi: { hint: string; lines: Line[] };
  offBoard: {
    items: { term: string; text: string }[];
    chessProfile: { platform: string; username: string; url: string; rating: string; show: boolean };
  };
  blog: { empty: string };
  contact: { text: string; email: string; links: Link[] };
  footer: { note: string; result: string };
}

export const profile: Profile = {
  name: 'Shola Abdulrasaq',
  firstName: 'Shola',
  lastName: 'Abdulrasaq',
  headline: 'Senior Product Engineer · Engineering Lead',
  oneLiner:
    'I build and lead products people use every day, from a food app with 200,000+ downloads to AI agents for manufacturers.',
  location: 'Lagos, Nigeria',
  availability: 'Open to remote',

  meta: {
    title: 'Shola Abdulrasaq · Senior Product Engineer and Engineering Lead',
    description:
      'Senior product engineer and engineering lead in Lagos, open to remote. I build and lead products people use every day.',
  },

  // TODO: add the file at public/cv.pdf, then set show to true.
  cv: { label: 'Download CV', href: '/cv.pdf', show: false },

  // TODO: add a square photo at public/images/profile.jpg, then set show to true.
  // It sits on the hero board like a piece, in a thin red frame.
  photo: { src: '/images/profile.jpg', alt: 'Shola Abdulrasaq', show: false },

  // What the annotation marks mean. Shown in the tooltips.
  marks: {
    '!': 'Chess notation for a good move.',
    '!!': 'Chess notation for a brilliant move.',
  },

  sections: {
    hero: { no: '1.', label: 'e4', heading: '' },
    about: { no: '2.', label: 'The opening', heading: 'About' },
    experience: { no: '3.', label: 'Moves played', heading: 'Experience' },
    projects: { no: '4.', label: 'Best games', heading: 'Projects' },
    knowledge: { no: '5.', label: 'Opening repertoire', heading: 'What I know' },
    skills: { no: '6.', label: 'The XI', heading: 'Skills' },
    offBoard: { no: '7.', label: 'Off the board', heading: 'Outside work' },
    blog: { no: '8.', label: 'Post-match analysis', heading: 'Blog' },
    contact: { no: '9.', label: 'Contact', heading: 'Your move.' },
  },

  about: {
    lead: 'I studied Electrical and Electronics Engineering at the University of Ilorin, then spent 8 years building software.',
    paragraphs: [
      'I started as a mobile developer in 2018. Since then I have worked as a product engineer and an engineering lead.',
      "I took FoodCourt's first mobile app from nothing to 200,000+ downloads, and grew into leading an 18-person engineering team.",
      'Today I am a Forward Deployed / AI Engineer. I build AI-enabled commerce and manufacturing systems on TypeScript, React and Odoo.',
    ],
    thinking: {
      label: 'How I think',
      text: 'Like a chess player. I like to see a few moves ahead, weigh trade-offs, and pick the plan that still works when the position changes.',
    },
    stats: [
      { value: '8', label: 'years building software' },
      { value: '200,000+', label: "downloads for FoodCourt's first mobile app", mark: '!!' },
      { value: '18', label: 'engineers on the team I led', mark: '!' },
    ],
  },

  // Newest first. The notation is decoration: change it to any move you like.
  experience: [
    {
      notation: '5. d4',
      role: 'Forward Deployed Engineer / AI Engineer',
      company: 'Current Technology Inc.',
      note: 'via Talent Nation',
      period: 'Jul 2026 – Present',
      highlights: [
        {
          text: 'Leading engineering delivery for Anchor Seal, a chemical manufacturer: AI-enabled commerce and manufacturing systems with TypeScript, React and Odoo, including automated costing and product discovery.',
        },
        {
          text: 'Built a tool-grounded AI product recommendation agent with automated claim validation. Evaluation results went from 10/15 to 15/15 test cases.',
          mark: '!',
        },
        {
          text: 'Automated AWS deployments and CI/CD. Deployment time went from 18 to 3.5 minutes.',
          mark: '!',
        },
        {
          text: 'Contributed to Circuit, an internal AI platform: LLM agent workflows, graph-based context retrieval and tool integrations.',
        },
      ],
    },
    {
      notation: '4. c3',
      role: 'Senior Product Engineer / Technical Product Manager',
      company: 'FoodCourt',
      note: 'YC W22',
      period: 'Feb 2021 – Apr 2026',
      highlights: [
        {
          text: "Architected and built FoodCourt's first mobile app, the foundation for a platform with 200,000+ downloads.",
          mark: '!!',
        },
        {
          text: 'Grew into product and engineering leadership, leading an 18-member engineering team across FoodCourt Shop, Group Ordering and FoodCourt Business.',
          mark: '!',
        },
        { text: 'Real-time order tracking over WebSockets, and QR-based pickup.' },
        {
          text: 'Meal recommendation logic with the data team (time of day, inventory, shelf life) to drive upsells.',
        },
        { text: 'AWS and Kubernetes infrastructure with GitHub Actions and Argo CD pipelines.' },
      ],
    },
    {
      notation: '3. Bc4',
      role: 'Founding Product Engineer (Part-time)',
      company: 'Moneey',
      period: 'Jan 2024 – Jan 2026',
      highlights: [
        {
          text: 'Helped build a fintech platform from its early stages: Flutter mobile apps and React/TypeScript web for payments, savings, cards and financial dashboards.',
        },
        {
          text: 'Reusable financial chart components. Automated mobile releases with GitHub Actions and Fastlane.',
        },
      ],
    },
    {
      notation: '2. Nf3',
      role: 'Software Engineer (Contract)',
      company: 'Beauty Hut Africa',
      note: "Techstars '23",
      period: 'Nov 2023 – Feb 2024',
      highlights: [
        {
          text: 'Developed the Odoo-powered e-commerce website and the Flutter iOS and Android apps: product discovery, checkout and customer commerce flows.',
        },
      ],
    },
    {
      notation: '1. e4',
      role: 'Mobile Developer',
      company: 'Profectus Technologies',
      period: 'Dec 2018 – Dec 2020',
      highlights: [
        {
          text: 'Customer and rider logistics apps. Helped migrate native Android and iOS apps to Flutter, with REST APIs and real-time delivery tracking.',
        },
      ],
    },
  ],

  education: 'B.Eng. Electrical and Electronics Engineering, University of Ilorin, 2019',

  // The game with `featured: true` is shown large. The rest follow in order.
  projects: [
    {
      title: 'FoodCourt mobile app',
      featured: true,
      position: 'FoodCourt needed its first mobile app. There was nothing to build on.',
      plan: 'I architected and built it from scratch: ordering, checkout, wallet, live order tracking and QR pickup.',
      result: { stat: '200,000+', text: 'downloads', mark: '!!' },
      // TODO: confirm the framework, then add 'React Native' or 'Flutter' to the front of this list.
      stack: ['WebSockets', 'AWS'],
      // TODO: add the app link, then set show to true.
      links: [{ label: 'See the app', href: '', show: false }],
    },
    {
      title: 'AI product recommendation agent',
      position:
        'AI product recommendations for Anchor Seal, a chemical manufacturer. Evaluations started at 10 of 15 test cases.',
      plan: 'I grounded the agent in tools and added automated claim validation.',
      result: { stat: '15/15', text: 'test cases passed, up from 10/15', mark: '!' },
      stack: ['TypeScript', 'LLMs', 'Odoo'],
      links: [],
      note: 'Client work for Anchor Seal. No public link.',
    },
    {
      title: 'Moneey wallet',
      position: 'A fintech app in its early stages: wallet, transfers, savings and cards.',
      plan: 'I helped build the Flutter apps and the React and TypeScript web app, with an in-house line chart package for balance history.',
      result: { text: 'Reusable chart components, and mobile releases automated with GitHub Actions and Fastlane.' },
      stack: ['Flutter', 'React', 'TypeScript'],
      // TODO: add the Moneey link, then set show to true.
      links: [{ label: 'See Moneey', href: '', show: false }],
    },
    {
      title: 'ThePeer Flutter SDK',
      position: 'The official Flutter SDK for Thepeer payments. Open source.',
      plan: 'I contributed features, bug fixes and docs.',
      result: { text: 'Open source, on GitHub.' },
      stack: ['Flutter'],
      links: [{ label: 'Source on GitHub', href: 'https://github.com/thepeerstack/flutter-sdk', show: true }],
    },
    {
      title: 'Linux DevOps Bootcamp',
      position: 'An interactive Linux bootcamp for DevOps engineers.',
      plan: 'I built it around a terminal simulator: 10 modules and 70+ tasks.',
      result: { stat: '70+', text: 'tasks across 10 modules' },
      stack: ['JavaScript'],
      links: [
        { label: 'Source on GitHub', href: 'https://github.com/Asquare17/linux-devops-bootcamp', show: true },
        // TODO: add the live demo link if there is one, then set show to true.
        { label: 'Live demo', href: '', show: false },
      ],
    },
  ],

  repertoire: [
    {
      title: 'Odoo and ERP systems',
      text: 'Inventory, sales, accounting and costing, connected to web, mobile and AI.',
    },
    {
      title: 'Mobile at scale',
      text: 'Flutter, React Native and native iOS and Android, from first release to 200,000+ downloads.',
    },
    {
      title: 'AI agents that can be trusted',
      text: 'Tool use, grounding, claim validation and automated evaluation.',
    },
    {
      title: 'Shipping and leading',
      text: 'CI/CD, AWS and Kubernetes, and leading teams from discovery to release.',
    },
  ],

  // The XI. Move a player by cutting it from one line and pasting it into another.
  // Lines are drawn left to right on the pitch. Players are drawn top to bottom.
  xi: {
    hint: 'Hover or tap a player to see the tools in that position.',
    lines: [
      {
        name: 'Keeper',
        job: 'Keeps everything running',
        players: [{ number: 1, role: 'Cloud', tools: ['AWS', 'Docker', 'Kubernetes', 'Terraform'] }],
      },
      {
        name: 'Defence',
        job: 'The back line',
        players: [
          { number: 2, role: 'Backend', tools: ['Node.js'] },
          { number: 5, role: 'Databases', tools: ['PostgreSQL', 'MongoDB', 'Redis'] },
          { number: 6, role: 'APIs', tools: ['REST APIs', 'WebSockets'] },
          { number: 3, role: 'CI/CD', tools: ['GitHub Actions', 'Argo CD'] },
        ],
      },
      {
        name: 'Midfield',
        job: 'Controls the game',
        players: [
          { number: 8, role: 'Web and ERP', tools: ['TypeScript', 'React', 'Odoo'] },
          {
            number: 4,
            role: 'Leadership',
            tools: ['Product discovery', 'Roadmapping', 'Team leadership'],
            captain: true,
          },
          { number: 10, role: 'Python', tools: ['Python'] },
        ],
      },
      {
        name: 'Attack',
        job: 'Where goals come from',
        players: [
          { number: 7, role: 'Cross-platform', tools: ['Flutter', 'React Native'] },
          { number: 9, role: 'AI agents', tools: ['LLM agents', 'Anthropic SDK', 'MCP', 'Automated evaluation'] },
          { number: 11, role: 'Native mobile', tools: ['iOS & Android (Swift, Kotlin)'] },
        ],
      },
    ],
  },

  offBoard: {
    items: [
      { term: 'Chess', text: 'I love the game. It is also how I like to work: a few moves ahead.' },
      {
        term: 'Arsenal',
        text: 'A Gooner, and a football fan generally. Weekends usually mean playing or watching football.',
      },
      {
        term: 'Also',
        text: 'Music, art (I visit galleries in Lagos), trivia (I was on the winning team of the University of Ilorin inter-faculty quiz in 2019) and history.',
      },
    ],
    // TODO: add your Lichess or Chess.com username and profile URL, then set show to true.
    // The rating is optional. Leave it empty to hide it.
    chessProfile: { platform: 'Lichess', username: '', url: '', rating: '', show: false },
  },

  blog: { empty: 'First analysis coming soon.' },

  contact: {
    text: 'Open to senior engineering, engineering lead and product engineering roles, in Lagos or remote.',
    email: 'asquare.shola@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/sholarasaq', show: true },
      { label: 'GitHub', href: 'https://github.com/Asquare17', show: true },
      // TODO: add your X/Twitter URL, then set show to true.
      { label: 'X', href: '', show: false },
    ],
  },

  footer: { note: 'Built in Lagos', result: '1–0' },
};
