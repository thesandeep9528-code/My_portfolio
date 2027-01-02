/**
 * Personal records and links.
 * Leave a string empty until the real URL exists — the UI shows an honest
 * pending state instead of a made-up profile.
 *
 * github:   "https://github.com/your-handle"
 * linkedin: "https://www.linkedin.com/in/your-handle"
 * email:    "you@domain.com"
 * resume:   "/resume.pdf"   (place the file in /public)
 */

export const profile = {
  name: "Sandeep Kumar",
  firstName: "Sandeep",
  lastName: "Kumar",
  roleLine: "GenAI Developer | AI Engineer",
  headline: "Building Intelligent Solutions with Generative AI.",
  intro:
    "I am a B.Tech Computer Science and IT student. I started with programming and Python, trained my thinking through DSA, and now build practical Generative AI applications.",
  github: "https://github.com/thesandeep9528-code",
  linkedin: "https://www.linkedin.com/in/sandeep-kumar-488581423/",
  email: "thesandeep9528@gmail.com",
  resume: "/sandeep-kumar-resume-8ba7abd.pdf",
  college: "Rajkiya Engineering College, Azamgarh",
  cgpa: "8.4",
};

export type NavItem = { id: string; label: string };

export const nav: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "experience", label: "Experience" },
  { id: "building", label: "Now" },
  { id: "achievements", label: "Record" },
  { id: "coding-universe", label: "Universe" },
  { id: "contact", label: "Contact" },
];

export const rail = [{ id: "hero", label: "Intro" }, ...nav];

export type SkillGroup = {
  id: string;
  label: string;
  summary: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    label: "Programming",
    summary: "The languages I use to think through problems and ship AI work.",
    items: ["Python", "SQL"],
  },
  {
    id: "genai",
    label: "GenAI",
    summary: "Concepts I study and apply while building intelligent applications.",
    items: ["LLMs", "RAG", "Prompt Engineering", "Embeddings"],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    summary: "Libraries and app frameworks in my Generative AI projects.",
    items: ["LangChain", "LangGraph", "Streamlit", "FastAPI"],
  },
  {
    id: "databases",
    label: "Databases",
    summary: "Stores I have learned for relational data and vector retrieval.",
    items: ["PostgreSQL", "ChromaDB"],
  },
  {
    id: "tools",
    label: "Tools",
    summary: "The everyday toolkit around the code.",
    items: ["Git", "GitHub", "VS Code", "Docker", "MCP"],
  },
];

export const skillNotes: Record<string, string> = {
  Python: "Where I started programming, and the language I use to build AI applications.",
  SQL: "Relational queries, including natural-language access in InsightDB.",
  LLMs: "Large language models, used inside practical applications.",
  RAG: "Retrieval-augmented generation — the approach behind Edusarthi AI.",
  "Prompt Engineering": "Writing instructions so a model’s answer is actually useful.",
  Embeddings: "Turning text into vectors that can be searched and compared.",
  LangChain: "A framework I use while composing LLM applications.",
  LangGraph: "For shaping LLM workflows as graphs.",
  Streamlit: "A framework for building interactive interfaces for AI applications.",
  FastAPI: "A Python framework for building API backends.",
  PostgreSQL: "The relational database I have learned and used.",
  ChromaDB: "The vector database used in Edusarthi AI.",
  Git: "Version control for the projects I build.",
  GitHub: "Where repositories live once a project is ready to share.",
  "VS Code": "My primary editor.",
  Docker: "Container tooling I have learned alongside my projects.",
  MCP: "Model Context Protocol, a tool integration standard I have been exploring.",
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  stack: string[];
  github: string;
  live: string;
};

export const projects: Project[] = [
  {
    slug: "edusarthi-ai",
    name: "Edusarthi AI",
    summary:
      "AI-powered college notice intelligence system using RAG, the ChatGPT API, and ChromaDB.",
    description:
      "Edusarthi AI applies retrieval-augmented generation to college notices. The system uses the ChatGPT API together with ChromaDB so notices can be retrieved and answered in context.",
    stack: ["RAG", "ChatGPT API", "ChromaDB"],
    github: "https://github.com/thesandeep9528-code/Pdf-RAG-project",
    live: "https://pdf-rag-project-esopyklerxexjq5luzrappq.streamlit.app/",
  },
  {
    slug: "insightdb",
    name: "InsightDB",
    summary:
      "Text-to-SQL copilot that lets people interact with databases using natural language.",
    description:
      "InsightDB is a text-to-SQL copilot. It turns a natural-language question into a way to interact with a database, so the person asking does not have to write the query by hand.",
    stack: ["Text-to-SQL", "Natural language", "Databases"],
    github: "https://github.com/thesandeep9528-code/text---sql_query",
    live: "https://text---sqlquery-bkbhr8zxp35akkrhja4mgq.streamlit.app/",
  },
  {
    slug: "mocksarthi",
    name: "MockSarthi",
    summary:
      "AI interview coach with text, voice, and video interview experiences and adaptive difficulty.",
    description:
      "MockSarthi is an AI interview coach. It supports text, voice, and video interview experiences, and it adjusts difficulty as the session progresses.",
    stack: ["Text", "Voice", "Video", "Adaptive difficulty"],
    github: "https://github.com/thesandeep9528-code/MockSarthi",
    live: "https://dist-seven-snowy-18.vercel.app/login",
  },
  {
    slug: "multiagent-system",
    name: "Multiagent System",
    summary:
      "A multi-agent AI project that brings agents together in a coordinated workflow.",
    description:
      "Multiagent System explores how multiple AI agents can work together as part of one coordinated workflow.",
    stack: ["Multi-agent AI", "Agentic workflows"],
    github: "https://github.com/thesandeep9528-code/Multiagent-system",
    live: "https://multiagent-system-2setzdljwdr2x4ggkjgg9j.streamlit.app/",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const journey = [
  {
    title: "Computer Science student",
    text: "I am pursuing a B.Tech in Computer Science and Information Technology. Coursework and fundamentals are the base I build from.",
  },
  {
    title: "Python and programming foundations",
    text: "I started by learning programming, with Python as the language I stayed with. The point was to understand what I was writing.",
  },
  {
    title: "DSA and problem-solving",
    text: "Data structures and algorithms came next. I used them to slow down, break a problem apart, and choose an approach on purpose.",
  },
  {
    title: "Generative AI learning",
    text: "I moved into Generative AI as a practice: large language models, retrieval, prompting, and embeddings — studied so I could build with them.",
  },
  {
    title: "Developing multiple AI projects",
    text: "I kept going, building practical AI projects for campus learning, database queries, interview practice, and multi-agent workflows.",
  },
  {
    title: "Learning Agentic AI",
    text: "I have studied Agentic AI, including how AI agents can use tools, make progress through a workflow, and coordinate with other agents.",
  },
  {
    title: "Learning AI System Design",
    text: "I am learning to plan reliable AI systems: RAG architectures and LLM pipelines, agent workflow design, evaluation and guardrails, plus how to track latency and token usage.",
  },
  {
    title: "Exploring MCP and multi-agent systems",
    text: "I am exploring the Model Context Protocol and multi-agent systems: how agents can connect to tools and coordinate work through a shared workflow.",
  },
];

export type Certification = { title: string; issuer: string; year: string };
export type Experience = { role: string; org: string; type: string; period?: string; points: string[]; link?: string };
export type Award = { title: string; position: string; detail: string; certificate?: string; repo?: string };

/** Add real entries only. Empty arrays render as open slots, not invented honors. */
export const certifications: Certification[] = [];
export const experience: Experience[] = [
  {
    role: "Independent AI Developer",
    org: "Self-directed Project Development",
    type: "Self-directed Project Development",
    period: "2025 – Present",
    points: [
      "Building practical Generative AI applications using Python and Large Language Models.",
      "Developing RAG-based applications using embeddings, vector databases and LLMs.",
      "Building AI-powered products including Edusarthi AI, MockSarthi, InsightDB and Multiagent System.",
      "Working with Streamlit, FastAPI, Python, PostgreSQL and ChromaDB.",
      "Exploring MCP and multi-agent architectures.",
    ],
  },
  {
    role: "Data Analytics & Dashboard Development",
    org: "VVDN Technologies – Dashboard Project",
    type: "Project-based Work",
    link: "https://clean-floralwhite-sparrow-33.hostingersite.com/",
    points: [
      "Prepared an Excel-based business intelligence dashboard for VVDN-related PCBA manufacturing company research.",
      "Collected, organized and structured company-level data.",
      "Performed data cleaning and analysis to make information more useful.",
      "Created executive-level visualizations to communicate business insights.",
      "Focused on a clear, professional dashboard for business understanding.",
    ],
  },
];
export const awards: Award[] = [
  {
    position: "3rd",
    title: "SIH Internal Hackathon",
    detail: "Secured 3rd position in the Smart India Hackathon internal hackathon.",
    certificate: "/certificates/sih-internal.jpeg",
  },
  {
    position: "2nd",
    title: "College AI Hackathon (HACKTOBER)",
    detail: "Our team secured 2nd position in the college-level AI Hackathon.",
    repo: "https://github.com/thesandeep9528-code/HACKATOBER",
  },
  {
    position: "Grand Finalist",
    title: "SHUBHSASTRA AI Hackathon",
    detail: "Grand finalist at the SHUBHSASTRA AI Hackathon with SmartMed.",
    repo: "https://github.com/thesandeep9528-code/SmartMed-Project-new",
  },
];

// Public TakeUForward profile snapshot. Update when the profile changes.
export const dsaProfile = {
  url: "https://takeuforward.org/profile/sandeepkumar123",
  solved: 83,
  total: 1481,
  contributions: 105,
  activeDays: 19,
  bestStreak: 5,
  badges: 1,
  levels: [
    { name: "Basic", solved: 50, total: 300 },
    { name: "Core", solved: 33, total: 863 },
    { name: "Pro", solved: 0, total: 316 },
  ],
  topics: [
    { name: "Arrays", solved: 24 },
    { name: "Pattern Printing", solved: 22 },
    { name: "Mathematics", solved: 13 },
    { name: "Recursion & Backtracking", solved: 10 },
    { name: "Strings", solved: 10 },
  ],
};

export const pathWords = [
  "Python & programming",
  "DSA & problem-solving",
  "Generative AI",
  "Real-world AI applications",
];
