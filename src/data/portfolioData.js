export const skills = [
  { name: 'JavaScript', cat: 'languages', icon: '🌐', level: 92 },
  { name: 'TypeScript', cat: 'languages', icon: '🔷', level: 85 },
  { name: 'Python', cat: 'languages', icon: '🐍', level: 88 },
  { name: 'Java', cat: 'languages', icon: '☕', level: 75 },
  { name: 'SQL', cat: 'languages', icon: '🗃️', level: 82 },
  { name: 'React.js', cat: 'frontend', icon: '⚛️', level: 95 },
  { name: 'React Native', cat: 'frontend', icon: '📱', level: 78 },
  { name: 'React Query', cat: 'frontend', icon: '🔄', level: 88 },
  { name: 'Micro-frontends', cat: 'frontend', icon: '🧩', level: 85 },
  { name: 'Tailwind CSS', cat: 'frontend', icon: '🎨', level: 88 },
  { name: 'Node.js', cat: 'backend', icon: '🟩', level: 90 },
  { name: 'Express.js', cat: 'backend', icon: '⚡', level: 86 },
  { name: 'NestJS', cat: 'backend', icon: '🐦', level: 80 },
  { name: 'FastAPI', cat: 'backend', icon: '🚀', level: 90 },
  { name: 'REST APIs', cat: 'backend', icon: '🔗', level: 90 },
  { name: 'MongoDB', cat: 'database', icon: '🍃', level: 85 },
  { name: 'MySQL', cat: 'database', icon: '🐬', level: 82 },
  { name: 'Redis', cat: 'database', icon: '🔴', level: 82 },
  { name: 'AWS Lambda', cat: 'cloud', icon: '☁️', level: 82 },
  { name: 'Amazon S3', cat: 'cloud', icon: '🪣', level: 82 },
  { name: 'OpenAI API', cat: 'ai', icon: '🤖', level: 90 },
  { name: 'LangChain', cat: 'ai', icon: '🔗', level: 85 },
  { name: 'RAG & FAISS', cat: 'ai', icon: '🧠', level: 88 },
  { name: 'Docker', cat: 'tools', icon: '🐳', level: 78 },
  { name: 'RabbitMQ', cat: 'tools', icon: '🐇', level: 82 },
  { name: 'Apache Kafka', cat: 'tools', icon: '📨', level: 72 },
]

export const experience = [
  {
    role: 'Freelance AI Developer',
    company: 'Independent',
    location: 'Remote',
    duration: 'Apr 2026 – Present',
    type: 'Freelance',
    color: 'var(--cyan)',
    points: [
      'Built a multilingual Hindi, English, and Hinglish WhatsApp assistant for dental clinics using FastAPI, OpenAI, LangChain, and RAG over clinic documents.',
      'Added tool calling for availability checks, appointment booking, lead capture, and human handoff, with Google Calendar integration.',
      'Designed complaint and low-confidence escalation to clinic staff; used RabbitMQ for async processing and Redis for conversation memory and rate limits.',
      'Created an AI invoice extraction platform that turns PDF and image invoices into validated structured data, with human review and Excel/CSV export.',
      'Used AWS S3 and Lambda for document ingestion and processing, MongoDB for extracted data, and Redis to avoid duplicate work.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Ncompass',
    location: 'Chennai, India',
    duration: 'Jan 2024 – Mar 2026',
    type: 'Full-time',
    color: 'var(--blue)',
    points: [
      'Built Python FastAPI services for GenAI workflows, integrating OpenAI APIs for document processing and automation.',
      'Developed React micro-frontends, improving modularity and increasing delivery speed by 25%.',
      'Reduced application load time by 35% with Redis caching, React Query, and more efficient database queries.',
      'Developed Node.js services and REST APIs, and used AWS Lambda, S3, and CloudWatch for file processing and production monitoring.',
      'Engineered Node.js and MySQL SaaS warehouse services handling thousands of daily API requests.',
      'Built AWS asynchronous workflows with Lambda, SQS, and SNS; migrated core services to TypeScript, reducing production bugs by 20%.',
    ],
  },
]

export const projects = [
  {
    title: 'WhatsApp AI Assistant',
    desc: 'A multilingual dental-clinic assistant that answers patient questions from clinic documents and supports appointment booking, lead capture, and human handoff.',
    tags: ['FastAPI', 'OpenAI', 'LangChain', 'RAG', 'FAISS', 'RabbitMQ'],
    icon: '🤖',
    gradient: 'linear-gradient(135deg, #171717 0%, #050505 100%)',
    featured: true,
  },
  {
    title: 'AI Invoice Data Extraction',
    desc: 'An invoice processing platform that extracts and validates vendor, tax, line-item, and total data from PDFs and images, with a review dashboard and spreadsheet export.',
    tags: ['Python', 'FastAPI', 'OpenAI', 'AWS Lambda', 'S3', 'React'],
    icon: '📄',
    gradient: 'linear-gradient(135deg, #121212 0%, #030303 100%)',
    featured: true,
  },
  {
    title: 'DevAudit AI',
    desc: 'AI-powered repository analysis with GitHub file ingestion, semantic search, RAG, and automated code review and maintainability scoring.',
    tags: ['React.js', 'Node.js', 'FastAPI', 'MongoDB', 'OpenAI', 'Redis'],
    icon: '🔎',
    gradient: 'linear-gradient(135deg, #1a1a1a 0%, #070707 100%)',
    live: 'https://devaudit-ai.netlify.app/',
    github: 'https://github.com/choubeyji246/Dev-Audit-AI',
  },
  {
    title: 'OptiQueue',
    desc: 'A decoupled image-processing service using asynchronous workers so long-running tasks do not block API requests, with rate limiting and object storage.',
    tags: ['Node.js', 'RabbitMQ', 'Redis', 'Cloudflare R2', 'Workers'],
    icon: '⚙️',
    gradient: 'linear-gradient(135deg, #141414 0%, #040404 100%)',
  },
]

export const services = [
  { icon: '⚛️', title: 'Frontend Engineering', desc: 'React applications, micro-frontends, reusable UI systems, and performance optimization.' },
  { icon: '⚙️', title: 'Backend & APIs', desc: 'Node.js and FastAPI services, REST APIs, event-driven workflows, and multi-tenant systems.' },
  { icon: '🤖', title: 'AI Applications', desc: 'LLM features, agentic workflows, RAG pipelines, tool calling, and structured outputs.' },
  { icon: '📄', title: 'Document Automation', desc: 'Invoice and document extraction with schema validation, confidence checks, and human review.' },
  { icon: '☁️', title: 'Cloud & Distributed Systems', desc: 'AWS Lambda and S3 workflows, queues, background workers, caching, and monitoring.' },
  { icon: '💬', title: 'Messaging Integrations', desc: 'WhatsApp Business integrations, conversational workflows, appointment booking, and human handoff.' },
]

export const marqueeItems = [
  'React.js', 'Node.js', 'TypeScript', 'FastAPI', 'MongoDB',
  'AWS Lambda', 'OpenAI API', 'LangChain', 'Redis', 'RAG',
  'React Native', 'RabbitMQ', 'MySQL', 'Docker', 'Python',
]
