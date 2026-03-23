export type ServiceTab = {
  tab: string;
  icon: string;
  title: string;
  text: string;
  bullets: string[];
  image: string;
};

export type IndustryCard = {
  title: string;
  icon: string;
  text: string;
};

export type ProjectCard = {
  title: string;
  image: string;
};

export type ResourceCard = {
  title: string;
  image: string;
};

export const heroBadges = ['Engineering', 'Construction', 'Procurement'];

export const serviceTabs: ServiceTab[] = [
  {
    tab: 'Engineering',
    icon: 'settings',
    title: 'Tech for sustainability',
    text:
      'Deliver end-to-end EPC solutions across energy, industrial and utility systems, combining planning, execution and measurable operational impact.',
    bullets: [
      'Sustainability driven solutions',
      'Process optimization',
      'End-to-end EPC services',
    ],
    image: '/images/service-engineering.png',
  },
  {
    tab: 'Construction',
    icon: 'construction',
    title: 'Field execution with precision',
    text:
      'Construction teams coordinated with schedules, supervision and site controls to improve delivery quality and reduce execution risk.',
    bullets: [
      'Site supervision',
      'Safety-led execution',
      'Quality control workflows',
    ],
    image: '/images/service-construction.webp',
  },
  {
    tab: 'Procurement',
    icon: 'inventory_2',
    title: 'Reliable sourcing and logistics',
    text:
      'Procurement pipelines built to secure critical materials, shorten delays and keep your projects moving without disruption.',
    bullets: [
      'Vendor management',
      'Critical material tracking',
      'Integrated logistics',
    ],
    image: '/images/service-procurement.webp',
  },
  {
    tab: 'Custom Fabrication',
    icon: 'precision_manufacturing',
    title: 'Built for demanding operations',
    text:
      'Custom fabrication and modular industrial solutions for specialized operations that require performance and consistency.',
    bullets: [
      'Custom production',
      'Modular assemblies',
      'High-performance materials',
    ],
    image: '/images/service-fabrication.webp',
  },
];

export const industries: IndustryCard[] = [
  {
    title: 'Metals',
    icon: 'factory',
    text: 'Custom solutions for plants, utilities and heavy industrial environments.',
  },
  {
    title: 'Mining',
    icon: 'group',
    text: 'Reliable EPC systems for remote, high-demand operational sites.',
  },
  {
    title: 'Energy',
    icon: 'bolt',
    text: 'Grid, solar and power projects with scalable engineering delivery.',
  },
  {
    title: 'Life Sciences',
    icon: 'biotech',
    text: 'Traceable and quality-driven delivery for regulated environments.',
  },
];

export const projects: ProjectCard[] = [
  {
    title: 'Smart Grid Assembly Line',
    image: '/images/project-1.jpg',
  },
  {
    title: 'Electric Vehicle Charging Station',
    image: '/images/project-2.jpg',
  },
  {
    title: 'Industrial Control System Upgrade',
    image: '/images/project-3.png',
  },
  {
    title: 'Data Center Control Room',
    image: '/images/project-4.jpeg',
  },
];

export const resources: ResourceCard[] = [
  {
    title: 'How Innovation Is Driving Success in EPC Projects',
    image: '/images/resource-1.png',
  },
  {
    title: 'The Digital Revolution in Manufacturing',
    image: '/images/resource-2.png',
  },
  {
    title: '5 Ways Innovation Drive EPC Project Success',
    image: '/images/resource-3.png',
  },
];
