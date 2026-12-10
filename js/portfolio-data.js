// Portfolio Data Source: modular single source of truth for resume & portfolio

export const PROFILE = {
  // Personal & Header
  name: "NITHIN",
  fullName: "Nithin Venkat Sharma P M",
  location: "Coimbatore, Tamil Nadu",
  tagline: "Software engineer in the making",
  lead: "CSE student at Amrita, SDE intern, and Hack101 2nd place runner-up. Focused on backend engineering, distributed systems, and AI-driven architectures.",

  status: "Open to opportunities",
  summary:
    "Computer Science student at Amrita, exploring backend engineering, distributed systems, and AI agents. I enjoy exploring ideas and bringing them to life through code.",
  techStack: [
    "Go",
    "Python",
    "TypeScript",
    "Kafka",
    "FastAPI",
    "PostgreSQL",
    "Docker",
  ],
  chips: [
    { label: "CSE @ Amrita", href: "#/about" },
    { label: "SDE Intern", href: "#/experience" },
    { label: "Hack101 · 2nd place", href: "#/awards" },
    { label: "4 projects", href: "#/projects" },
  ],
  buttons: [
    {
      label: "Resume ↓",
      href: "assets/resume.pdf",
      primary: true,
      download: true,
    },
    { label: "View projects", href: "#/projects" },
    { label: "Contact", href: "#/contact" },
  ],

  // Rotating titles for typewriter on the hanging wooden sign
  roles: [
    "SDE intern,",
    "Backend & Systems Developer,",
    "AI-driven Architectures,",
    "Hack101 runner-up,",
    "Building scalable software,",
  ],

  // Contact Coordinates
  contact: {
    email: "nithin.p.m2006@gmail.com",
    linkedin: "https://linkedin.com/in/nithin-p-m-",
    linkedinDisplay: "linkedin.com/in/nithin-p-m-",
    github: "https://github.com/Nithin0306",
    githubDisplay: "github.com/Nithin0306",
    resumePdf: "assets/resume.pdf",
  },

  // Education
  education: {
    institution: "Amrita Vishwa Vidyapeetham",
    location: "Coimbatore, Tamil Nadu",
    degree: "B.Tech in Computer Science and Engineering",
    period: "Aug 2024 – May 2028",
    cgpa: "8.76 / 10",
  },

  // Work & Club Experience
  experience: [
    {
      id: "tensor-club",
      role: "Web Developer",
      company: "Tensor Club, Amrita Vishwa Vidyapeetham",
      period: "Jul 2025 – Apr 2026",
      bullets: [
        "Built the 'Featured Projects' and 'All Projects' pages with React and Tailwind CSS, achieving a 99 Lighthouse performance score with 0.3s First Contentful Paint and zero cumulative layout shift.",
        "Implemented responsive, terminal-style interactive card layouts with uniform rendering across mobile and desktop viewports, contributing to 98 accessibility and 100 SEO scores for the pages.",
      ],
    },
    {
      id: "pedagogy",
      role: "Automation Intern",
      company: "The Pedagogy Community",
      period: "Apr 2026 – Jun 2026",
      bullets: [
        "Architected an AI pipeline that transforms raw webinar recordings into structured courses, reducing manual production time from 8 hours to under 15 minutes.",
        "Bypassed API file-size constraints by building a multi-threaded chunking engine that runs 20-minute audio slices in parallel, maintaining perfect timestamp alignment.",
        "Developed an automated speech-stitching and MCQ generation system that strips awkward Q&A pauses via FFmpeg and builds 5 scenario-based quizzes per lesson.",
      ],
    },
  ],

  // 4 Featured Level Projects (mirrors data/portfolio.json as offline fallback)
  projects: [
    {
      id: "gocdc",
      level: "1",
      title: "GoCDC",
      tagline: "Event-Driven CDC Pipeline",
      role: "Solo Developer",
      status: "Shipped",
      badge: "1,400 ev/s",
      shot: "assets/shots/gocdc.png",
      theme: "water",
      overview:
        "Most apps keep asking their database what changed. GoCDC listens to PostgreSQL's write-ahead log instead and streams every change to a Kafka-compatible broker (Redpanda) at 1,400 events a second. Changes fan out to Redis and MongoDB with under 150 ms of lag, and zero events were lost in a 500-concurrent-transaction benchmark.",
      metrics: [
        { val: "1,400", lbl: "EVENTS / SEC" },
        { val: "<150ms", lbl: "REPLICATION LAG" },
        { val: "0", lbl: "LOST IN BENCHMARK" }
      ],
      stack: ["Go", "PostgreSQL WAL", "Kafka / Redpanda", "Redis", "MongoDB", "Docker"],
      links: {
        github: "https://github.com/Nithin0306/gocdc"
      }
    },
    {
      id: "archivist",
      level: "2",
      title: "Archivist",
      tagline: "Autonomous ADR Enforcement Agent",
      role: "Solo Developer",
      status: "Active",
      badge: "<60s review",
      shot: "assets/shots/archivist.png",
      theme: "cinema",
      overview:
        "Teams agree on architecture rules, then forget them in code review. Archivist is a GitHub Action that reads each pull request with a LangGraph agent and checks it against the team's Architecture Decision Records. In simulations it blocked injected violations like client-side secret leaks, and cut feedback from hours to under 60 seconds.",
      metrics: [
        { val: "<60s", lbl: "REVIEW FEEDBACK" },
        { val: "100%", lbl: "ADRS ENFORCED" },
        { val: "Blocks", lbl: "SECRET LEAKS" }
      ],
      stack: ["Python", "LangGraph", "Model Context Protocol (MCP)", "GitHub Actions", "LLMs"],
      links: {
        github: "https://github.com/Nithin0306/archivist"
      }
    },
    {
      id: "dayta",
      level: "3",
      title: "Dayta",
      tagline: "AI Document & Academic Assistant",
      role: "Full Stack Developer",
      status: "Live",
      badge: "Vector RAG",
      shot: "assets/shots/dayta.png",
      theme: "study",
      overview:
        "Academic schedules are long PDFs nobody wants to search. Dayta reads them, stores the meaning in Pinecone, and answers questions in a chat that remembers the conversation. Guardrails keep every answer inside official university data, preventing hallucinations.",
      metrics: [
        { val: "RAG", lbl: "PINECONE SEARCH" },
        { val: "Multi", lbl: "TURN MEMORY" },
        { val: "Guarded", lbl: "OFFICIAL DATA ONLY" }
      ],
      stack: ["React (Vite)", "TypeScript", "FastAPI", "Pinecone", "Gemini API"],
      links: {
        github: "https://github.com/Nithin0306/dayta"
      }
    },
    {
      id: "skillup",
      level: "4",
      title: "SkillUp",
      tagline: "AI-Powered Skill Gap Analyzer",
      role: "Backend & AI Developer",
      status: "Awarded",
      badge: "Hack101 · 2nd",
      shot: "assets/shots/skillup.png",
      theme: "gap",
      overview:
        "SkillUp reads a resume, compares it with a target role, and suggests the projects and courses that close the gaps. Built at Hack101 in a collaborative sprint and placed 2nd out of 30+ teams.",
      metrics: [
        { val: "2nd", lbl: "HACK101" },
        { val: "30+", lbl: "TEAMS" },
        { val: "Sprint", lbl: "BUILD TIME" }
      ],
      stack: ["FastAPI", "Python", "Vector Search", "NLP", "React"],
      links: {
        github: "https://github.com/Nithin0306/SkillUp"
      }
    }
  ],

  // Skills
  skills: {
    languages: [
      "C",
      "C++",
      "Java",
      "JavaScript",
      "Python",
      "SQL",
      "Go (Golang)",
    ],
    frameworks: [
      "React.js",
      "FastAPI",
      "Node.js",
      "Express.js",
      "LangChain",
      "LangGraph",
    ],
    databases: ["PostgreSQL", "MongoDB", "Supabase", "Redis", "Pinecone"],
    tools: ["Git", "GitHub", "Docker", "Postman", "Linux", "Kafka", "FFmpeg"],
    concepts: [
      "Data Structures",
      "System Design",
      "Event-Driven Architecture",
      "SDLC",
      "RAG Pipelines",
    ],
  },

  // Achievements & Hackathons
  achievements: [
    {
      id: "hack101",
      rank: "2nd place",
      event: "Hack101 (out of 30+ teams)",
      project: "SkillUp",
      projectLink: "#/projects/skillup",
      note: "Developed SkillUp, an AI-powered resume analyzer that detects skill gaps and curates personalized project and course recommendations for target job roles.",
    },
    {
      id: "build2break",
      rank: "3rd place",
      event: "Build2Break Hackathon (out of 80+ teams)",
      project: "VITA-CARE",
      note: "Built VITA-CARE, a voice-integrated, Gemini AI-powered microservice ecosystem that automates healthcare appointment scheduling and WhatsApp medication reminders.",
    },
    {
      id: "gssoc",
      rank: "Contributor",
      event: "GirlScript Summer of Code (GSSoC)",
      project: "Open Source",
      note: "Merged 4 pull requests across independent open-source repositories, spanning Redis-backed setup automation, API unit test coverage, and SEO metadata improvements.",
    },
  ],
};

let profileLoadPromise = null;

export function loadProfile() {
  if (!profileLoadPromise) {
    profileLoadPromise = (async () => {
      try {
        const res = await fetch("data/portfolio.json?v=33");
        if (res.ok) {
          const data = await res.json();
          Object.assign(PROFILE, data);
        }
      } catch (e) {
        console.warn("Could not load portfolio.json, using built-in profile fallback.", e);
      }
      return PROFILE;
    })();
  }
  return profileLoadPromise;
}
