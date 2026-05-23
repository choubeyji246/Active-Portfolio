export const skills = [
  { name: 'React.js',     cat: 'frontend', icon: '⚛️',  level: 95 },
  { name: 'JavaScript',   cat: 'frontend', icon: '🌐',  level: 92 },
  { name: 'TypeScript',   cat: 'frontend', icon: '🔷',  level: 85 },
  { name: 'Tailwind CSS', cat: 'frontend', icon: '🎨',  level: 90 },
  { name: 'Vue.js',       cat: 'frontend', icon: '🟢',  level: 70 },
  { name: 'React Native', cat: 'frontend', icon: '📱',  level: 75 },
  { name: 'HTML5/CSS3',   cat: 'frontend', icon: '🧱',  level: 95 },
  { name: 'Redux',        cat: 'frontend', icon: '🔁',  level: 80 },
  { name: 'Node.js',      cat: 'backend',  icon: '🟩',  level: 88 },
  { name: 'NestJS',       cat: 'backend',  icon: '🐦',  level: 80 },
  { name: 'Express.js',   cat: 'backend',  icon: '⚡',  level: 85 },
  { name: 'Spring Boot',  cat: 'backend',  icon: '🍃',  level: 78 },
  { name: 'FastAPI',      cat: 'backend',  icon: '🚀',  level: 72 },
  { name: 'Java',         cat: 'backend',  icon: '☕',  level: 75 },
  { name: 'Python',       cat: 'backend',  icon: '🐍',  level: 70 },
  { name: 'REST APIs',    cat: 'backend',  icon: '🔗',  level: 90 },
  { name: 'MongoDB',      cat: 'database', icon: '🍃',  level: 85 },
  { name: 'MySQL',        cat: 'database', icon: '🐬',  level: 82 },
  { name: 'Redis',        cat: 'database', icon: '🔴',  level: 76 },
  { name: 'AWS',          cat: 'cloud',    icon: '☁️',  level: 78 },
  { name: 'AWS Amplify',  cat: 'cloud',    icon: '⚡',  level: 82 },
  { name: 'OpenAI API',   cat: 'cloud',    icon: '🤖',  level: 85 },
  { name: 'Git',          cat: 'tools',    icon: '🔀',  level: 92 },
  { name: 'Docker',       cat: 'tools',    icon: '🐳',  level: 72 },
  { name: 'Linux',        cat: 'tools',    icon: '🐧',  level: 75 },
  { name: 'AG Grid',      cat: 'tools',    icon: '📊',  level: 80 },
]

export const experience = [
  {
    role: 'Software Developer',
    company: 'Ncompass',
    location: 'Chennai, India',
    duration: 'Jul 2024 – Mar 2026',
    type: 'Full-time',
    color: 'var(--cyan)',
    points: [
      'Developed React micro-frontends, boosting modularity and delivery speed by 25%.',
      'Optimized application performance using React Query caching and AG Grid for large enterprise datasets.',
      'Built POCs with Vue.js, NestJS, and GenAI integrations using OpenAI APIs.',
      'Implemented secure JWT authentication and validation in Spring Boot microservices.',
      'Led migrations across Node.js, React, and AWS Amplify versions — improving performance, security, and compatibility.',
      'Worked with reusable UI components and modular frontend architecture aligned with AEM/CMS-driven development.',
    ],
  },
  {
    role: 'SDE Intern',
    company: 'Ncompass',
    location: 'Chennai, India',
    duration: 'Jan 2024 – Jun 2024',
    type: 'Internship',
    color: 'var(--blue)',
    points: [
      'Built full-stack applications with React, Node.js, NestJS, MySQL, and MongoDB.',
      'Improved backend performance with JWT auth, Redis caching, and HTTP compression.',
      'Implemented secure login using Bcrypt and data validation using JOI.',
      'Worked on React Native mobile apps and deployed projects on Linux/cloud environments.',
    ],
  },
]

export const projects = [
  {
    title: 'DevAudit AI',
    desc: 'AI-powered repository analysis platform. Integrates GitHub REST API to scan .java, .js, .ts, .py files with RAG pipelines, semantic search, and automated code review scoring.',
    tags: ['React.js', 'Node.js', 'FastAPI', 'MongoDB', 'OpenAI API', 'Redis'],
    icon: '🤖',
    gradient: 'linear-gradient(135deg, #0d2535 0%, #091a2a 100%)',
    live: 'https://13-201-119-37.sslip.io/',
    github: 'https://github.com/choubeyji246/Dev-Audit-AI',
    featured: true,
  },
  {
    title: 'Auth Microservice',
    desc: 'Secure authentication system with NestJS and Spring Boot. Features JWT tokens, Bcrypt password hashing, Redis session caching, and JOI schema validation.',
    tags: ['NestJS', 'Spring Boot', 'Redis', 'JWT', 'MySQL'],
    icon: '🔐',
    gradient: 'linear-gradient(135deg, #1a0d35 0%, #0d0520 100%)',
    github: 'https://github.com/choubeyji246/Internship-Projects/tree/Intership-Projects/team-esprit-ankitc-fullstack-assesment/backend',
  },
  {
    title: 'React Native App',
    desc: 'Cross-platform mobile application with secure auth flows, REST API integrations, and cloud deployment on Linux infrastructure.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'AWS'],
    icon: '📱',
    gradient: 'linear-gradient(135deg, #0d2010 0%, #051208 100%)',
    github: 'https://github.com/choubeyji246/Internship-Projects/tree/Intership-Projects/mrMangerExpo',
  },
]

export const services = [
  { icon: '⚛️', title: 'Frontend Engineering',  desc: 'React micro-frontends, component systems, performance optimization with React Query & AG Grid.' },
  { icon: '⚙️', title: 'Backend Development',   desc: 'REST APIs with Node.js/NestJS, Spring Boot microservices, JWT auth, Redis caching.' },
  { icon: '🔗', title: 'Full Stack Apps',        desc: 'End-to-end product development from database schema design to pixel-perfect UI.' },
  { icon: '🤖', title: 'AI / GenAI Integration', desc: 'OpenAI API integrations, RAG pipelines, semantic search, and AI-powered code analysis.' },
  { icon: '☁️', title: 'Cloud & DevOps',         desc: 'AWS Amplify deployments, Linux hosting, environment migrations, and version upgrades.' },
  { icon: '🧩', title: 'CMS / AEM Development',  desc: 'AEM fundamentals, CMS-driven architecture, content authoring, and component-based development.' },
]

export const marqueeItems = [
  'React.js', 'Node.js', 'TypeScript', 'Spring Boot', 'MongoDB',
  'AWS Amplify', 'OpenAI API', 'NestJS', 'Redis', 'FastAPI',
  'React Native', 'Vue.js', 'MySQL', 'Docker', 'Python',
]
