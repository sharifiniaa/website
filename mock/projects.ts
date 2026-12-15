import type {IconDefinition} from '@fortawesome/fontawesome-svg-core';
import {faGithub} from '@fortawesome/free-brands-svg-icons';
import {
  faBagShopping,
  faBriefcase,
  faGraduationCap,
  faKeyboard,
  faMobileScreen,
  faPlaneDeparture,
} from '@fortawesome/free-solid-svg-icons';

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  icon: IconDefinition;
  summary: string;
  tags: string[];
  links: ProjectLink[];
};

export type ProjectGroup = {
  title: string;
  description: string;
  projects: Project[];
};

export const projectGroups: ProjectGroup[] = [
  {
    title: 'Websites and web apps',
    description: 'Products I worked on as a front-end developer.',
    projects: [
      {
        name: '780 Travel',
        icon: faPlaneDeparture,
        summary:
          'The main website of Tehran Internet (780), where people book tickets, tours and hotels. I worked on its redesign and the move to a modern React stack.',
        tags: ['Website', 'Next.js', 'React', 'TypeScript'],
        links: [{label: '780.ir', href: 'https://780.ir/'}],
      },
      {
        name: '780 PWA',
        icon: faMobileScreen,
        summary:
          'The installable web app for 780’s payment services. I worked on it alongside the main website.',
        tags: ['PWA', 'Next.js', 'React Query', 'TypeScript'],
        links: [{label: 'pwa.780.ir', href: 'https://pwa.780.ir/'}],
      },
      {
        name: 'RealPars',
        icon: faGraduationCap,
        summary:
          'An online learning platform for PLC programming. I built a documentation website for product manuals and a dashboard for the company’s data.',
        tags: ['Website', 'Dashboard', 'Next.js', 'Storybook'],
        links: [{label: 'realpars.com', href: 'https://realpars.com/'}],
      },
      {
        name: 'LiaTeam',
        icon: faBagShopping,
        summary:
          'An online shop for skin, hair and body care. I built the store and a logistics dashboard with charts for orders and deliveries.',
        tags: ['E-commerce', 'Dashboard', 'React', 'Redux'],
        links: [{label: 'liateam.ir', href: 'https://liateam.ir/'}],
      },
    ],
  },
  {
    title: 'Open source',
    description: 'Side projects with public code on GitHub.',
    projects: [
      {
        name: 'Job Scraper',
        icon: faBriefcase,
        summary:
          'Collects LinkedIn job posts by keyword and location, stores them in PostgreSQL and sends them to a Telegram channel.',
        tags: ['Node.js', 'TypeScript', 'Selenium', 'Docker'],
        links: [
          {
            label: 'GitHub',
            href: 'https://github.com/sharifiniaa/job-scraper',
          },
        ],
      },
      {
        name: 'Random Virtual Keyboard',
        icon: faKeyboard,
        summary:
          'A React on-screen keyboard that shuffles its keys every time it opens.',
        tags: ['React', 'JavaScript', 'Ant Design'],
        links: [
          {
            label: 'GitHub',
            href: 'https://github.com/sharifiniaa/react-randomly-virtual-keyboard',
          },
        ],
      },
      {
        name: 'This website',
        icon: faGithub,
        summary:
          'The site you are looking at: my portfolio, resume and contact page.',
        tags: ['Next.js', 'React', 'TypeScript', 'Sass'],
        links: [
          {label: 'GitHub', href: 'https://github.com/sharifiniaa/website'},
        ],
      },
    ],
  },
];
