// Single source for every project: the Home carousel, /projects and /projects/[slug]
// all read from here. Facts come from the previous site; nothing is added.

export type TechGroup = { label: string; items: string[] };

export type Project = {
  slug: string;
  title: string;
  /** One line, used on cards and slides. */
  summary: string;
  /** Longer paragraph for the detail page. */
  description: string;
  /** At most 4, shown on cards and slides. */
  tags: string[];
  /** Small accent label, e.g. "Used by real users". */
  label?: string;
  team?: boolean;
  featured?: boolean;
  liveUrl?: string;
  youtube?: { id: string; url: string; title: string; vertical?: boolean };
  repoUrl: string;
  tech: TechGroup[];
  /** Only for the featured projects. Any missing section is left off the page. */
  caseStudy?: {
    problem?: string;
    built?: string;
    howItWorks?: string[];
    result?: string;
  };
};

export const projects: Project[] = [
  {
    slug: 'smart-buyer-ai',
    title: 'Smart Buyer AI',
    label: 'Used by real users',
    featured: true,
    summary:
      'Finds international companies likely to buy raw sheep wool, duck down or cashmere, and explains why each one is a match.',
    description:
      'A knowledge-based system that finds international companies likely to buy raw sheep wool, duck down or cashmere. It crawls company websites, extracts grounded facts with offline NLP, and reasons over product rules to classify each lead with an explainable evidence score.',
    tags: ['Python', 'FastAPI', 'Next.js', 'NLP'],
    liveUrl: 'https://frontend-beta-eight-18.vercel.app/',
    repoUrl: 'https://github.com/AlizaGhaffar/Smart-Buyer-AI',
    tech: [
      { label: 'Backend', items: ['Python', 'FastAPI', 'BeautifulSoup'] },
      { label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { label: 'Tools', items: ['pytest', 'Docker'] },
      { label: 'Methods', items: ['Knowledge Representation & Reasoning', 'NLP Extraction', 'Explainable AI'] },
    ],
    caseStudy: {
      problem:
        'Lots of companies look like they might buy raw sheep wool, duck down or cashmere. Many don’t, and every wrong lead costs time to check.',
      built:
        'A knowledge-based system that reads company websites and decides whether each company is a likely buyer. Every decision comes with an evidence score, so you can see why a lead was kept or dropped.',
      howItWorks: [
        'Crawls the website of each candidate company.',
        'Extracts grounded facts from the pages with offline NLP.',
        'Reasons over product rules to classify the lead.',
        'Gives each lead an explainable evidence score.',
      ],
      result: 'The false-positive rate went from 85% to 15%, and the system is used by real users.',
    },
  },
  {
    slug: 'digital-mazdoor',
    title: 'Digital Mazdoor',
    featured: true,
    summary:
      'Turns a request in English, Urdu or Roman Urdu into a matched, priced and scheduled booking, with a reason for every decision.',
    description:
      "An agentic AI service platform for Pakistan's informal economy. Users describe what they need in English, Urdu or Roman Urdu, and a pipeline of specialized agents interprets the request, matches and ranks providers, works out scheduling and pricing, simulates the booking, and handles follow-ups and disputes, with a reasoning trace explaining each decision.",
    tags: ['Python', 'FastAPI', 'Next.js', 'React Native'],
    liveUrl: 'https://digital-mazdoor-app.vercel.app/',
    youtube: { id: 'QL0uec5Lhts', url: 'https://youtube.com/shorts/QL0uec5Lhts', title: 'Digital Mazdoor demo', vertical: true },
    repoUrl: 'https://github.com/AlizaGhaffar/digital_mazdoor_app',
    tech: [
      { label: 'Backend', items: ['Python', 'FastAPI'] },
      { label: 'Frontend', items: ['Next.js', 'React Native (Expo)'] },
      { label: 'Model', items: ['OpenRouter (DeepSeek)'] },
      { label: 'Methods', items: ['Multi-Agent Pipeline', 'Reasoning Traces'] },
    ],
    caseStudy: {
      problem:
        "Pakistan's informal economy needs a simple way to book everyday services from a plain request, in whichever language people actually type: English, Urdu or Roman Urdu.",
      built:
        'An agentic service platform. You write what you need, and a pipeline of specialized agents takes it from request to booking. A reasoning trace explains each decision along the way.',
      howItWorks: [
        'An agent interprets the request, whatever the language.',
        'Providers are matched and ranked.',
        'Scheduling and pricing are worked out.',
        'The booking is simulated.',
        'Follow-ups and disputes are handled by their own agents.',
      ],
    },
  },
  {
    slug: 'nimbusflow',
    title: 'NimbusFlow: AI Customer Support Agent',
    featured: true,
    summary:
      'Answers support requests from Gmail, WhatsApp and a web form, and hands off to a human when it should.',
    description:
      'An AI customer-success agent that handles support requests from Gmail, WhatsApp and a web form. Messages flow through Kafka to an agent worker that creates tickets, analyzes sentiment, searches the knowledge base, escalates to a human when needed, and replies on the original channel.',
    tags: ['OpenAI Agents SDK', 'Kafka', 'FastAPI', 'PostgreSQL'],
    youtube: { id: 'pL7ZdmW453I', url: 'https://youtu.be/pL7ZdmW453I', title: 'NimbusFlow demo' },
    repoUrl: 'https://github.com/AlizaGhaffar/The-CRM-Digital-FTE-Factory-Final-Hackathon-5',
    tech: [
      { label: 'Backend', items: ['Python', 'FastAPI'] },
      { label: 'Frontend', items: ['React'] },
      { label: 'Database', items: ['PostgreSQL + pgvector'] },
      { label: 'Tools', items: ['OpenAI Agents SDK', 'Groq (Llama)', 'Apache Kafka', 'Docker'] },
      { label: 'Channels', items: ['Gmail API', 'Twilio WhatsApp'] },
    ],
    caseStudy: {
      problem:
        'Support requests come in on Gmail, WhatsApp and a web form. Each one needs a ticket, the right answer, and a human when the agent shouldn’t handle it alone.',
      built:
        'An AI customer-success agent that takes requests from all three channels and replies on the channel the customer used.',
      howItWorks: [
        'Messages from every channel flow through Kafka to an agent worker.',
        'The worker creates a ticket and analyzes the sentiment.',
        'It searches the knowledge base for an answer.',
        'It escalates to a human when needed.',
        'It replies on the original channel.',
      ],
    },
  },
  {
    slug: 'personal-ai-employee',
    title: 'Personal AI Employee',
    summary:
      'An AI employee on Claude Code that watches email and social accounts, plans the work, and acts after human approval.',
    description:
      'An AI employee built on Claude Code. Python watchers monitor Gmail, LinkedIn, Facebook and Twitter, then items move through a planning and human-approval pipeline before it acts through MCP servers for email, social posting and Odoo ERP. It also includes an autonomous task loop and a weekly CEO briefing.',
    tags: ['Claude Code', 'MCP', 'Python', 'Odoo ERP'],
    youtube: { id: '5tyrwNKJ3GM', url: 'https://youtu.be/5tyrwNKJ3GM', title: 'Personal AI Employee demo' },
    repoUrl: 'https://github.com/AlizaGhaffar/Personal-AI-Employee-Hackathon-0',
    tech: [
      { label: 'Backend', items: ['Python', 'Odoo ERP'] },
      { label: 'Tools', items: ['Claude Code', 'MCP Servers', 'Playwright'] },
      { label: 'Integrations', items: ['Gmail API', 'Facebook Graph API', 'Twitter API', 'Human-in-the-Loop'] },
    ],
  },
  {
    slug: 'token-efficient-coding-agent',
    title: 'Token-Efficient Coding Agent',
    team: true,
    summary:
      'A coding agent where every edit needs human approval, and nine token-saving techniques cut model usage.',
    description:
      'A team project: a policy-enforced coding agent built around a single FastAPI core that owns security policy, execution, persistence and budget accounting, with thin CLI, VS Code and read-only GitHub PR review clients. Every file edit and command needs a human approval bound to the exact diff, commands run in a network-disabled Docker sandbox, and nine switchable token-saving techniques cut model usage.',
    tags: ['Python', 'FastAPI', 'Docker', 'VS Code Extension'],
    repoUrl: 'https://github.com/sharjeelmajeed/Token-Efficient-Coding-Agent',
    tech: [
      { label: 'Backend', items: ['Python', 'FastAPI'] },
      { label: 'Clients', items: ['VS Code Extension (TypeScript)', 'Typer CLI'] },
      { label: 'Database', items: ['SQLite'] },
      { label: 'Tools', items: ['Maxim AI Bifrost', 'Ollama', 'Tavily', 'Docker'] },
      { label: 'Methods', items: ['Token Optimization', 'Human-in-the-Loop', 'Sandboxed Execution'] },
    ],
  },
  {
    slug: 'physical-ai-robotics-book',
    title: 'Physical AI Robotics Book with RAG-based Chatbot',
    summary: 'A book on physical AI robotics with a RAG chatbot that answers questions about what you’re reading.',
    description:
      'A book on physical AI robotics integrated with a RAG-based chatbot for interactive learning and question answering. It shows AI applied to robotics, inside interactive documentation.',
    tags: ['RAG', 'FastAPI', 'Qdrant', 'Docusaurus'],
    liveUrl: 'https://physical-ai-robotics-book.vercel.app/',
    repoUrl: 'https://github.com/AlizaGhaffar/hackathon-physical-ai---robotics-book',
    tech: [
      { label: 'Frontend', items: ['Docusaurus', 'React', 'TypeScript'] },
      { label: 'Backend', items: ['Python', 'FastAPI'] },
      { label: 'Database', items: ['Qdrant', 'Neon PostgreSQL'] },
      { label: 'Tools', items: ['OpenAI API', 'Cohere Embeddings'] },
    ],
  },
  {
    slug: 'ai-todo-chatbot',
    title: 'AI Todo Chatbot',
    summary: 'A todo app you manage by chatting in plain language.',
    description: 'An AI-powered todo chatbot that understands natural-language commands to manage tasks.',
    tags: ['OpenAI Agents SDK', 'MCP Server'],
    liveUrl: 'https://todo-ai-chatbot-lime.vercel.app/',
    repoUrl: 'https://github.com/AlizaGhaffar/todo-ai-chatbot',
    tech: [
      { label: 'Backend', items: ['MCP Server'] },
      { label: 'Tools', items: ['OpenAI Agents SDK'] },
      { label: 'Features', items: ['Agentic Architecture', 'Conversation Persistence', 'Secure Authentication'] },
    ],
  },
  {
    slug: 'full-stack-todo-app',
    title: 'Full-Stack Todo Application',
    summary: 'A full-stack todo app with an async FastAPI backend, JWT auth and a Next.js frontend, built with AI subagents.',
    description:
      'A full-stack todo application built with modern web development practices and AI-powered subagents.',
    tags: ['Next.js', 'FastAPI', 'SQLModel', 'PostgreSQL'],
    liveUrl: 'https://fullstack-todo-app-with-subagents.vercel.app/',
    repoUrl: 'https://github.com/AlizaGhaffar/fullstack-todo-app-with-subagents',
    tech: [
      { label: 'Backend', items: ['FastAPI (async/await)', 'SQLModel'] },
      { label: 'Database', items: ['Neon PostgreSQL'] },
      { label: 'Auth', items: ['JWT + bcrypt'] },
      { label: 'Frontend', items: ['Next.js', 'TypeScript', 'Tailwind CSS'] },
      { label: 'Tools', items: ['Claude Code Agents', 'uv', 'npm'] },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
