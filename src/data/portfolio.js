export const personalInfo = {
  name: 'Gonzalo Mendoza',
  role: 'Full Stack Developer',
  location: 'Santa Fe, Argentina',
  age: '19 years old',
  birthday: 'August 2, 2006',
  education: 'Information Engineering student (1st year)',
  email: '2.gonzalo.mendoza.322@gmail.com',
  github: 'https://github.com/GonzaloMSG',
  linkedin: 'https://www.linkedin.com/in/gonzalo-mendoza-90535b325/',
};

export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export const skills = [
  { name: 'JavaScript', level: 'Advanced' },
  { name: 'React', level: 'Advanced' },
  { name: 'HTML / CSS', level: 'Advanced' },
  { name: 'Tailwind CSS', level: 'Intermediate' },
  { name: 'PHP', level: 'Intermediate' },
  { name: 'Python', level: 'Intermediate' },
  { name: 'MySQL', level: 'Intermediate' },
  { name: 'PostgreSQL', level: 'Intermediate' },
  { name: 'Git', level: 'Intermediate' },
  { name: 'Vite', level: 'Intermediate' },
];

export const projects = [
  {
    title: 'Guía Panamá & AI Assistant',
    description: 'A premium tourism platform featuring interactive guides, custom travel planners, automated WhatsApp reservations, and a Gemini-powered conversational AI chatbot concierge.',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Gemini AI', 'Node.js'],
    github: 'https://github.com/GonzaloMSG/panama-v3',
    live: 'https://panama-v3-final.vercel.app',
    images: ['/projects/panama-1.png', '/projects/panama-2.png'],
  },
  {
    title: 'Private Sales Manager',
    description: 'Management tool for a family business with weight tracking, quantity management, and daily financial collection.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/GonzaloMSG/private-sales-manager',
    images: ['/projects/sales-manager.png'],
  },
  {
    title: 'El Impostor',
    description: 'Interactive party game application with dynamic category management for enhanced replayability.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/GonzaloMSG/Impostor.github.io',
    live: 'https://GonzaloMSG.github.io/Impostor.github.io',
    images: ['/projects/impostor.png'],
  },
  {
    title: 'Gestion de Equipos',
    description: 'Algorithm-driven app that generates balanced 5v5 teams automatically based on player parameters.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/GonzaloMSG/Gestiondeequipos.github.io',
    live: 'https://GonzaloMSG.github.io/Gestiondeequipos.github.io',
    images: ['/projects/team-manager.png'],
  },
  {
    title: 'Universal AI Indexer',
    description: 'Python utility for parsing, indexing, and organizing large-scale data points efficiently.',
    tech: ['Python'],
    github: 'https://github.com/GonzaloMSG/Universal-AI-Indexer',
    images: ['/projects/ai-indexer.png'],
  },
];

export const experience = [
  {
    period: '2025 - Present',
    title: 'Information Engineering Student',
    org: 'University - 1st Year',
    description: 'Studying software development, algorithms, and data structures.',
  },
  {
    period: '2024 - 2025',
    title: 'Self-taught Full Stack Developer',
    org: 'Personal Projects',
    description: 'Built web apps including business tools, games, and AI utilities.',
  },
  {
    period: '2020 - 2024',
    title: 'Technical Secondary School',
    org: 'Secundaria Técnica 322, Santo Tomé',
    description: 'Technical foundations in mathematics and technology.',
  },
];
