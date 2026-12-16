export type Article = {
  id: number;
  title: string;
  image: string;
  description: string;
};

export type ResumeEntry = {
  date: number;
  time_ago: string;
  text: string;
};

export type Skill = {
  name: string;
  image: string;
};

export const blog: Article[] = [
  {
    id: 1,
    title: 'Why React',
    image: '/blog-image1.png',
    description: `Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi.`,
  },
  {
    id: 2,
    title: 'Why Next.js',
    image: '/blog-image1.png',
    description:
      'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi.',
  },
];

export const about = {
  message:
    "Software engineer with +5 years of experience. I've worked as a Front-End Developer since 2017 and enjoyed continuously developing, implementing, and adopting new technologies to maximize development efficiency and produce innovative applications. Currently working as a Front-End Developer at Tehran Internet(780).",
};

export const resume: ResumeEntry[] = [
  {
    date: 2017,
    time_ago: '2017-2018',
    text: 'I started my career path as a FrontEnd developer by joining Farabi Accelerator on Balona startup. That business was about advertisement. I Developed a vanilla JavaScript library for user interaction detection and ad display. I also developed the Dashboard with React.js and redux with two types of users and with different rules and permissions.',
  },
  {
    date: 2018,
    time_ago: '2018-2020',
    text: 'I joined the LiaTeam company, The business of LiaTeam was about E-commerce, so I developed the E-commerce website with Javascript and React.js and a dashboard with Typescript and React with extensive graphical statistics with Google charts for visualizing the orders and delivery.',
  },
  {
    date: 2020,
    time_ago: '2020-2021',
    text: "I started to work in a new business field by joining a RealPars company based in the Netherlands with many users. The business was a marketplace and learning online platform for PLC programming. I worked on existing websites with the Shopify platform and Liquid language, developed a document website with Next.js for product information and manuals, and created a dashboard for visualizing the company's data.",
  },
  {
    date: 2021,
    time_ago: '2021-Present',
    text: "I started my new journey by joining Tehran Internet (*780#), the first company in fintech transactions with more than 2 million daily transactions. There are two businesses in 780. The core is fintech, and the second and newest is tourism, like booking.com. So I started to develop both of them: a PWA for fintech and a tourism website and the company's main website with TypeScript, React and Next.js",
  },
];

export const skills: Skill[] = [
  {
    name: 'JavaScript',
    image: '/javascript.png',
  },
  {
    name: 'TypeScript',
    image: '/typescript.png',
  },
  {
    name: 'ReactJS',
    image: '/react.png',
  },
  {
    name: 'NextJS',
    image: '/nextjs.png',
  },
  {
    name: 'NodeJS',
    image: '/nodejs.png',
  },
  {
    name: 'NestJS',
    image: '/nestjs.png',
  },
  {
    name: 'Docker',
    image: '/docker.png',
  },
  {
    name: 'CSS3 + HTML5',
    image: '/html-css.png',
  },
  {
    name: 'VueJS',
    image: '/vuejs.png',
  },
  {
    name: 'GraphQL',
    image: '/graphql.png',
  },
];

export const contactData = {
  section_info:
    'Either you have an inquiry about a potential project, a question about programming or whatever pops into your mind, drop me a message and I will get back to you as soon as possible.',
  personal_info: [
    {
      title: 'EMAIL',
      text: 'hosein.sharifinia@gmail.com',
    },
    {
      title: 'WEBSITE',
      text: 'www.hoseinsharfinia.ir',
    },
  ],
};
