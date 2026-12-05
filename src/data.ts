export const links = {
  email: 'martin.rivera@wustl.edu',
  github: 'https://github.com/Mart305',
  linkedin: 'https://www.linkedin.com/in/martin-rivera-2239a7204/',
  resume: '/resume.pdf',
};

export const skills = [
  {
    title: 'Languages',
    items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'C++', 'C#', 'SQL', 'PHP', 'HTML/CSS'],
  },
  {
    title: 'Frameworks & Platforms',
    items: ['React', 'React Native', 'Node.js', 'MongoDB', 'MySQL', 'AWS', 'Unity', 'Apache'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Pandas', 'Eclipse', 'Arduino', 'AVR Assembly', 'GeoJSON'],
  },
];

export const experience = [
  {
    role: 'Freelance Web Developer',
    org: 'Self-Employed',
    location: 'Dallas, TX',
    period: 'Sep 2025 – Present',
    points: [
      'Shipped production websites for clients, including a site for Sarah Vella and New Wavve, a mobile auto detailing business in Dallas–Fort Worth',
      'Built the New Wavve public site with a before-and-after gallery, package pricing, and online booking that takes a Stripe deposit and holds the appointment on Google Calendar',
      'Added an owner dashboard so the shop can change prices, hours, services, and gallery photos without a code change',
    ],
  },
  {
    role: 'Software Engineer Intern',
    org: 'Parkland Hospital',
    location: 'Dallas, TX',
    period: 'Jun 2025 – Aug 2025',
    points: [
      'Prototyped a React Native indoor navigation app in TypeScript for a Shark Tank-style pitch to hospital management',
      'Engineered a GeoJSON mapping system converting CAD floor plans into coordinate-aligned digital maps with sub-meter accuracy',
      'Implemented A* pathfinding to calculate optimal routes between 15+ departments and points of interest',
    ],
  },
  {
    role: 'IT & Financial Internal Auditor',
    org: 'Parkland Hospital',
    location: 'Dallas, TX',
    period: 'Jun 2025 – Aug 2025',
    points: [
      'Audited 3,000+ Ethernet ports across hospital facilities, verifying network security and access compliance',
      'Documented noncompliant ports and coordinated with IT to enforce security policy remediation',
      'Analyzed cash management processes covering handling, transport, and reconciliation',
    ],
  },
  {
    role: 'Creative Lab Consultant',
    org: 'Arts & Sciences Computing, WashU',
    location: 'St. Louis, MO',
    period: 'Aug 2022 – Present',
    points: [
      'Managed digital tools and equipment selection, improving resource efficiency by 20%',
      'Resolved technical issues across computers, printers, and projectors, reducing downtime by 15%',
      'Led equipment recycling plus hardware and software upgrades, improving inventory management by 10%',
    ],
  },
  {
    role: 'Dallas Mayor\'s Fellows Intern',
    org: 'Parkland Hospital',
    location: 'Dallas, TX',
    period: 'Jun 2021 – Aug 2021',
    points: [
      'Managed administrative data with spreadsheet and presentation tooling, improving data accessibility by 20%',
      'Collaborated with medical professionals to streamline patient service processes, reducing wait times by 25%',
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  href?: string;
  external?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Sarah Vella',
    description:
      'Freelance client website for Sarah Vella, designed and shipped as a production site.',
    tech: ['HTML/CSS', 'JavaScript'],
  },
  {
    title: 'New Wave Detail',
    description:
      'Site and live booking for New Wavve, a Dallas–Fort Worth mobile detailing business. Before-and-after gallery, package pricing, Stripe deposits, and an owner dashboard for hours and services.',
    tech: ['JavaScript', 'Netlify', 'Stripe', 'Supabase'],
    href: 'https://newwavedetail.netlify.app/',
    external: true,
  },
  {
    title: 'ParklandGo',
    description:
      'Indoor navigation app for Parkland Hospital. GeoJSON maps generated from CAD floor plans, A* routing between departments, built in React Native.',
    tech: ['React Native', 'TypeScript', 'GeoJSON', 'A*'],
    href: 'https://parkland-navigation.vercel.app/',
    external: true,
  },
  {
    title: 'BearBites',
    description:
      'iOS app for WashU students that tracks dining nutrition, manages meal points, and recommends meals based on fitness goals.',
    tech: ['Swift', 'iOS'],
    href: 'https://github.com/Mart305/BearBites',
    external: true,
  },
  {
    title: 'Incursion',
    description:
      'Interactive game published on itch.io with custom graphics and sound design, built in Unity for Video Game Programming at WashU.',
    tech: ['Unity', 'C#', 'itch.io'],
    href: 'https://mart305.itch.io/incursion',
    external: true,
  },
];

export const demos = [
  {
    title: 'Pathfinding Visualizer',
    description: 'Watch Dijkstra, A*, and BFS race through mazes you draw.',
    path: '/pathfinding',
    tech: ['React', 'Algorithms'],
  },
  {
    title: 'Snake Game',
    description: 'The classic, with modern controls and score tracking.',
    path: '/snake-game',
    tech: ['Canvas', 'TypeScript'],
  },
  {
    title: 'Command Line',
    description: 'Unix-like CLI with a virtual file system in the browser.',
    path: '/cli',
    tech: ['React', 'TypeScript'],
  },
  {
    title: 'Tech Store',
    description: 'E-commerce demo with a working cart and checkout flow.',
    path: '/tech-store',
    tech: ['React', 'State'],
  },
  {
    title: 'Assembly Visualizer',
    description: 'Step through AVR assembly and watch registers change.',
    path: '/assembly-visualizer',
    tech: ['AVR', 'Education'],
  },
  {
    title: 'OS Visualizer',
    description: 'Process scheduling and memory management, animated.',
    path: '/os-visualizer',
    tech: ['OS Concepts'],
  },
  {
    title: 'Reservation Analyzer',
    description: 'Charts and insights over a mock reservation dataset.',
    path: '/reservation-analyzer',
    tech: ['Recharts', 'Data'],
  },
];

export const education = [
  {
    school: 'Washington University in St. Louis',
    degree: 'B.S. Computer Science, Minor in Finance',
    period: 'Expected May 2026',
    detailGroups: [
      {
        label: 'Computer Science',
        items: [
          'Software Engineering for External Clients',
          'Parallel & Concurrent Programming',
          'Rapid Prototyping',
          'Data Structures & Algorithms',
          'Video Game Programming',
          'Data Science',
          'Object-Oriented Programming',
          'Artificial Intelligence',
        ],
      },
      {
        label: 'Math & Finance',
        items: [
          'Capital Markets & Financial Management',
          'Investments',
          'Calculus II & III',
          'Matrix Algebra',
          'Probability & Statistics',
          'Discrete Mathematics',
        ],
      },
    ],
  },
  {
    school: 'Barack Obama Male Leadership Academy',
    degree: 'High School Diploma — Valedictorian',
    period: 'May 2022',
    detailGroups: [
      {
        label: 'Honors',
        items: [
          'Valedictorian',
          'National AP Scholar with Distinction',
          'National Hispanic Recognition Scholar',
          'World Affairs Council DFW: 20 Under 20',
          'National Honor Society President',
        ],
      },
    ],
  },
];
