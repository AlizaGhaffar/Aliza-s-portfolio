// The quick-answer bot: fixed questions and fixed answers, no API key and no server.
// To add one, add an entry to `answers`. Facts come from the other data files, so the
// bot stays in step with the page.
import { certificates, education, skills } from './profile';
import { featuredProjects, projects } from './projects';
import { site } from './site';

export type ChatLink = { label: string; href: string; download?: string };
export type ChatReply = { text: string; links?: ChatLink[] };

type Answer = ChatReply & {
  /** Shown as a button. Leave it out for answers that are only found by typing. */
  question?: string;
  /** Lowercase words or phrases, English or Roman Urdu. Longer phrases count for more. */
  keywords: string[];
};

const contactLinks: ChatLink[] = [
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'LinkedIn', href: site.linkedin },
];

const projectKeywords: Record<string, string[]> = {
  'smart-buyer-ai': ['smart buyer', 'buyer', 'wool', 'cashmere', 'duck down', 'false positive', 'false positives'],
  'digital-mazdoor': ['digital mazdoor', 'mazdoor'],
  nimbusflow: ['nimbusflow', 'nimbus', 'nimbus flow', 'customer support', 'whatsapp agent'],
  'personal-ai-employee': ['ai employee', 'personal ai employee', 'employee'],
  'token-efficient-coding-agent': ['coding agent', 'token efficient', 'token'],
  'physical-ai-robotics-book': ['robotics book', 'physical ai robotics book', 'book', 'kitab'],
  'ai-todo-chatbot': ['todo chatbot', 'ai todo', 'taskbot', 'todo'],
  'full-stack-todo-app': ['full stack todo', 'fullstack todo', 'todo app', 'todo application', 'taskflow'],
};

// Earlier entries win ties.
const answers: Answer[] = [
  ...projects.map((project) => ({
    text: `${project.title}: ${project.summary}`,
    keywords: projectKeywords[project.slug] ?? [project.title.toLowerCase()],
    links: [
      { label: 'Details', href: `/projects/${project.slug}` },
      ...(project.liveUrl ? [{ label: 'Live demo', href: project.liveUrl }] : []),
    ],
  })),
  {
    question: 'Who is Aliza?',
    text: `Aliza is an AI student and developer in Karachi who builds AI agents and full-stack apps. Aliza studies ${education.main.degree} at ${education.main.institution}.`,
    keywords: ['who is', 'who are you', 'about aliza', 'about yourself', 'introduce', 'introduction', 'kaun', 'kon', 'kon hai', 'kaun hai', 'kya karti', 'taaruf'],
    links: [{ label: 'About', href: '/#about' }],
  },
  {
    question: 'What projects has Aliza built?',
    text: `There are ${projects.length} projects on this site. The featured ones are ${featuredProjects
      .map((p) => p.title.split(':')[0])
      .join(', ')}.`,
    keywords: ['project', 'projects', 'portfolio', 'built', 'build', 'banaya', 'banaye', 'banayi', 'demo', 'apps', 'best work'],
    links: [{ label: 'See all projects', href: '/projects' }],
  },
  {
    question: 'What are the main skills?',
    text: skills
      .slice(0, 5)
      .map((group) => `${group.category}: ${group.items.join(', ')}`)
      .join('\n'),
    keywords: ['skill', 'skills', 'tech', 'technology', 'technologies', 'stack', 'tech stack', 'language', 'languages', 'tools', 'python', 'typescript', 'javascript', 'fastapi', 'react', 'nextjs', 'next js', 'docker', 'kafka', 'database', 'mcp', 'rag', 'frontend', 'backend', 'openai', 'ata hai', 'aata hai'],
    links: [{ label: 'All skills', href: '/#skills' }],
  },
  {
    question: 'Where does Aliza study?',
    text: `${education.main.degree} at ${education.main.institution}, ${education.main.period}. Also in the ${education.program.title} (${education.program.institution}), ${education.program.period}.`,
    keywords: ['study', 'studies', 'studying', 'student', 'education', 'university', 'college', 'degree', 'smiu', 'semester', 'governor', 'parhai', 'parhti', 'padhai', 'padhti', 'taleem'],
    links: [{ label: 'Education', href: '/#education' }],
  },
  {
    question: 'Any awards or certificates?',
    text: certificates.map((c) => `${c.issuer}: ${c.title}`).join('\n'),
    keywords: ['award', 'awards', 'certificate', 'certificates', 'certification', 'certifications', 'achievement', 'achievements', 'hackathon', 'hackathons', 'winner', 'won', 'nasa', 'ai seekho', 'google', 'jeeta', 'jeeti', 'inaam'],
    links: [{ label: 'View certificates', href: '/#certificates' }],
  },
  {
    question: 'How can I contact Aliza?',
    text: `Email is best: ${site.email}. If you're hiring or building something interesting, write and say what it's about.`,
    keywords: ['contact', 'email', 'mail', 'reach', 'message', 'linkedin', 'hire', 'hiring', 'job', 'internship', 'freelance', 'available', 'rabta', 'raabta', 'baat karni', 'number', 'phone'],
    links: contactLinks,
  },
  {
    question: 'Can I see the CV?',
    text: 'Yes, you can download it as a PDF.',
    keywords: ['cv', 'resume', 'download cv', 'experience', 'tajurba'],
    links: [{ label: 'Download CV', href: site.cv, download: site.cvFileName }],
  },
  {
    text: 'The code is on GitHub. Each project page also links to its own repository.',
    keywords: ['github', 'code', 'source code', 'repo', 'repository'],
    links: [{ label: 'GitHub', href: site.github }],
  },
  {
    text: 'Next, Aliza wants to work as a Forward Deployed or Agentic AI Engineer, and later build for Physical AI and robotics.',
    keywords: ['goal', 'goals', 'future', 'plan', 'plans', 'career', 'next step', 'robotics', 'forward deployed', 'fde', 'mustaqbil'],
    links: [{ label: 'How Aliza works', href: '/#approach' }],
  },
  {
    text: `Aliza is based in ${site.location}.`,
    keywords: ['location', 'where', 'based', 'city', 'country', 'karachi', 'pakistan', 'live', 'rehti', 'kahan', 'kahan rehti', 'shehar'],
  },
  {
    text: "Hi! Pick a question below, or type your own.",
    keywords: ['hi', 'hello', 'hey', 'salam', 'salaam', 'assalam', 'assalamualaikum', 'aoa'],
  },
  {
    text: "You're welcome! Anything else you'd like to know?",
    keywords: ['thanks', 'thank you', 'thank', 'thankyou', 'shukriya', 'shukria'],
  },
];

const fallback: ChatReply = {
  text: "I only have answers to a few set questions, and that isn't one of them. Pick one below, or ask Aliza directly.",
  links: contactLinks,
};

export const quickQuestions = answers.flatMap((a) => (a.question ? [a.question] : []));

const normalize = (text: string) => ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;

/** The answer whose keywords match best, or a polite "I don't know". */
export function findReply(message: string): ChatReply {
  const exact = answers.find((a) => a.question === message);
  if (exact) return exact;

  const text = normalize(message);
  let best: ChatReply = fallback;
  let bestScore = 0;
  for (const answer of answers) {
    // A phrase of n words scores n squared, so "todo app" beats "todo" plus a stray word.
    const score = answer.keywords
      .filter((keyword) => text.includes(` ${keyword} `))
      .reduce((sum, keyword) => sum + keyword.split(' ').length ** 2, 0);
    if (score > bestScore) {
      best = answer;
      bestScore = score;
    }
  }
  return best;
}
