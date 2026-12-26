// About page content. Facts come from the previous site; nothing is added.

export const education = {
  main: {
    institution: 'Sindh Madressatul Islam University (SMIU)',
    degree: 'BS Artificial Intelligence',
    period: '2024–2028',
  },
  program: {
    title: 'Agentic and Robotic AI Engineering Program',
    institution: 'Governor Sindh Initiative for GenAI, Web3 & Metaverse',
    period: 'Feb 2024 – present',
    note: 'Selected for the FDE & Startup Founder Trainee program',
  },
  earlier:
    'Intermediate, Pre-Medical, Govt. Degree Girls College Sheikh Zaid (2022–2024) · Matriculation, Biology, ASF Public School (2020–2022)',
};

export const skills: { category: string; items: string[] }[] = [
  { category: 'AI and agents', items: ['OpenAI Agents SDK', 'OpenAI Agent Kit', 'RAG-based chatbots'] },
  { category: 'MCP', items: ['MCP server development', 'FastMCP'] },
  { category: 'Frontend', items: ['Next.js 15', 'TypeScript', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Python', 'FastAPI'] },
  { category: 'Databases', items: ['PostgreSQL', 'Neon', 'pgvector', 'Qdrant', 'SQLite'] },
  { category: 'DevOps and tools', items: ['Docker', 'Git', 'Kafka'] },
  { category: 'Currently learning', items: ['Kubernetes', 'Dapr', 'Ray'] },
  { category: 'Future focus', items: ['ROS 2', 'NVIDIA Isaac', 'Gazebo', 'VLA models'] },
];

export const certificates = [
  {
    title: 'Winner, Certificate of Appreciation',
    issuer: 'NASA Space Apps Challenge Karachi 2026',
    detail: 'Winner for the challenge "Field Shift Adaptive Farming", 15 November 2026.',
    image: '/certificates/nasa-space-apps-karachi-2026-winner.jpeg',
    alt: 'NASA Space Apps Challenge Karachi 2026 Certificate of Appreciation presented to Aliza Ghaffar as Winner for Field Shift Adaptive Farming',
    link: { label: 'View certificate', href: '/certificates/nasa-space-apps-karachi-2026-winner.jpeg' },
  },
  {
    title: 'Regional Shortlist, Certificate of Achievement',
    issuer: 'AI Seekho 2026 Google Antigravity National Hackathon',
    detail: '12th position among 200+ teams in the Karachi Region.',
    image: '/certificates/ai-seekho-2026-regional-shortlist.webp',
    alt: 'AI Seekho 2026 Certificate of Achievement presented to Aliza Ghaffar for reaching the Regional Shortlist',
    link: { label: 'View certificate', href: '/certificates/ai-seekho-2026-regional-shortlist.webp' },
  },
  {
    title: 'Engineer AI Agents with Agent Development Kit (ADK)',
    issuer: 'Google Cloud Skills Boost',
    detail: 'April 2026.',
    image: '/certificates/engineer-ai-agents-adk.webp',
    alt: 'Google Cloud skill badge: Engineer AI Agents with Agent Development Kit (ADK)',
    link: { label: 'Verify credential', href: 'https://www.credly.com/go/tWjW6rxR1wLS3ZU5JwUi8A' },
  },
];
