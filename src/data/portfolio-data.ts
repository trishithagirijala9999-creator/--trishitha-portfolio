export interface ProjectRepository {
  label: string;
  url: string;
  badge?: string;
  isPrimary?: boolean;
}

export interface Project {
  number: string;
  id: string;
  name: string;
  fullTitle?: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  role?: string;
  stack: string[];
  platform: string;
  status: string;
  context?: string;
  githubVerified: boolean;
  demoVerified: boolean;
  githubUrl?: string;
  repositories?: ProjectRepository[];
  liveUrl?: string;
  screenshot?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: {
    name: string;
    level?: string;
  }[];
}

export interface ResponsibilityItem {
  id: string;
  step: string;
  title: string;
  description: string;
  iconType: "communication" | "requirements" | "allocation" | "coordination" | "settlement";
}

export interface ExperienceItem {
  company: string;
  role: string;
  affiliation: string;
  summary: string;
  responsibilities: ResponsibilityItem[];
}

export interface HackathonEvent {
  id: string;
  number: string;
  title: string;
  organizer: string;
  type: "National Hackathon" | "Developer Event" | "Technical Workshop";
  date: string;
  role: "Team Participant" | "Attendee / Participant";
  description: string;
  keyOutcomes: string[];
  verificationUrl?: string;
  problemStatement?: string;
}

export interface SocialProfile {
  id: string;
  name: string;
  platform: "github" | "linkedin" | "codechef" | "leetcode" | "hackerrank" | "whatsapp";
  url: string;
  isPlaceholder?: boolean;
  handle: string;
  brandColor: string;
  category:
    | "Code & Repositories"
    | "Professional Network"
    | "Problem Solving"
    | "Competitive Programming"
    | "Instant Messaging"
    | "Domain Challenges";
  description: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  phoneDisplay: string;
  whatsapp?: string;
  whatsappDisplay?: string;
  location: string;
  availability: string;
  responseNote: string;
}

export const PROFILE_IMAGES = {
  primary: {
    src: "/images/trishitha-profile-primary.jpg?v=20261114_hd",
    alt: "Trishitha Girijala — Aspiring Software Engineer and AI & ML Enthusiast",
    caption: "Trishitha Girijala",
    subcaption: "Aspiring Software Engineer • AI & ML Enthusiast",
  },
  secondary: {
    src: "/images/trishitha-profile-secondary.jpg?v=20261114",
    alt: "Trishitha Girijala — Computer Science and Engineering (AI & ML) Student",
    caption: "Trishitha Girijala",
    subcaption: "B.Tech CSE (AI & ML) • Class of 2028",
  },
  additional: {
    src: "/images/trishitha-profile-additional.jpg?v=20261114",
    alt: "Trishitha Girijala — Software Engineering & Full-Stack Development Focus",
    caption: "Trishitha Girijala",
    subcaption: "Software Engineering Focus",
  },
  contact: {
    src: "/images/trishitha-contact-bg.jpg?v=20261117",
    alt: "Trishitha Girijala — Contact Information Portrait",
    caption: "Trishitha Girijala",
    subcaption: "Software Engineering Placement Candidate",
  },
};

export const HERO_CONTENT = {
  greeting: "HELLO, I'M TRISHITHA",
  name: "TRISHITHA GIRIJALA",
  degree: "B.Tech Computer Science and Engineering – AI & ML",
  specialization: "Artificial Intelligence and Machine Learning",
  role: "Aspiring Software Engineer",
  headline: "Full-Stack Development | AI & Generative AI",
  description:
    "Third-year B.Tech Computer Science and Engineering student specializing in AI & ML at Sasi Institute of Technology & Engineering with an 8.7 CGPA. Hands-on experience developing full-stack web applications and Python-driven platforms, with active participation in five hackathons building real-world solutions.",
  primaryCta: "View Projects",
  secondaryCta: "Contact Me",
  statusLabel: "Third-year student • Expected graduation: 2028 • CGPA: 8.7/10 • Sasi Institute of Technology & Engineering",
  githubUrl: "https://github.com/trishithagirijala9999-creator",
  linkedinUrl: "https://www.linkedin.com/in/trishitha-girijala-b6a99b338/",
  verifiedTech: [
    "Python",
    "Java",
    "C",
    "JavaScript",
    "SQL",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
    "Prisma ORM",
  ],
};

export const ABOUT_CONTENT = {
  label: "ABOUT ME",
  headingLine1: "Academic Background &",
  headingLine2: "Professional Summary.",
  paragraphs: [
    "Motivated third-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, with an interest in Full-Stack Development and Generative AI. Hands-on experience building practical software projects using Python, JavaScript, React, Next.js, and modern web technologies. Interested in developing scalable, user-focused applications that solve real-world problems. Actively strengthening problem-solving and software engineering skills through hands-on projects, hackathons, and continuous learning.",
  ],
  education: {
    degree: "B.Tech CSE – Artificial Intelligence and Machine Learning",
    branch: "Computer Science and Engineering",
    specialization: "Artificial Intelligence and Machine Learning",
    institution: "Sasi Institute of Technology & Engineering",
    collegeLocation: "Tadepalligudem, Andhra Pradesh",
    hometown: "Koyyalagudem, Eluru District, Andhra Pradesh, India",
    currentYear: "Third-Year Student",
    expectedGraduation: "2028",
    cgpa: "8.7/10",
    status: "Third-Year Undergraduate",
  },
  journey: [
    {
      phase: "01",
      title: "Core Computer Science Foundations",
      detail:
        "Data structures, algorithmic analysis, object-oriented programming in Python, Java, and C, relational database systems with SQL, and software engineering methodologies.",
    },
    {
      phase: "02",
      title: "Full-Stack Development & Applied AI/ML",
      detail:
        "Developing scalable modern web applications with React.js, Next.js, TypeScript, Node.js, PostgreSQL, Prisma, MongoDB, and exploring Generative AI and machine learning workflows.",
    },
    {
      phase: "03",
      title: "Hackathon Sprints & Practical Platforms",
      detail:
        "Participated in five hackathons (including Smart India Hackathon twice, FORGE INSPIRA 2025, and Google Build with AI 2026), building real-world solutions like BuildFlow AI, AgriDirect, and GrameenBiz AI.",
    },
  ],
};

export const VISION_MISSION_CONTENT = {
  label: "VISION & MISSION",
  heading: "Vision & Mission",
  subheading: "Guiding principles driving my technical development, problem-solving, and career journey.",
  vision: {
    title: "MY VISION",
    description:
      "To become a skilled technology professional and contribute to building intelligent, scalable, and impactful solutions through Artificial Intelligence and modern software engineering. My vision is to use technology to simplify complex challenges, create meaningful innovations, and make digital solutions more accessible to people and businesses.",
    points: [
      "Build intelligent, scalable, and impactful software engineering solutions.",
      "Use technology to simplify complex real-world challenges.",
      "Create meaningful innovations that make digital tools accessible to people and businesses.",
    ],
  },
  mission: {
    title: "MY MISSION",
    description:
      "To continuously develop my technical knowledge and transform ideas into practical software solutions. I aim to strengthen my expertise in Artificial Intelligence, Machine Learning, Generative AI, and Full-Stack Development while improving my programming, problem-solving, and engineering skills. Through hands-on projects, collaboration, and continuous learning, I strive to create reliable applications that address real-world challenges.",
    points: [
      "Continuously develop technical knowledge and transform ideas into practical solutions.",
      "Strengthen expertise across AI, Machine Learning, Generative AI, and Full-Stack Development.",
      "Enhance core programming, problem-solving, and software engineering rigor through collaboration and hands-on projects.",
    ],
  },
};

export const PROJECTS_SECTION_CONTENT = {
  label: "FEATURED PROJECTS",
  headingLine1: "Applied Code Into",
  headingLine2: "Working Solutions.",
  description:
    "A verified portfolio of full-stack platforms, machine learning architectures, agricultural marketplaces, and algorithmic software engineering projects.",
};

export const PROJECTS: Project[] = [
  {
    number: "01",
    id: "buildflow-ai",
    name: "BuildFlow AI",
    fullTitle: "BuildFlow AI – Construction Operations and Records Management Platform",
    category: "Construction Operations / Full-Stack",
    platform: "Full-Stack Web (Next.js)",
    description:
      "Developing a construction operations and records management platform designed to organize project information and streamline construction-related workflows.",
    problem:
      "Construction projects frequently suffer from fragmented documentation, delayed progress updates between field teams and stakeholders, and lost records across job sites.",
    solution:
      "Centralized construction record management platform with structured milestones, daily progress logs, role-based workflows, and database-backed audit trails.",
    features: [
      "Database-driven milestone tracking & daily progress logging",
      "Material management matrix & cross-contractor workflow coordination",
      "Role-based visibility for contractors, supervisors, and stakeholders",
      "Type-safe schema validation and relational database-backed records",
    ],
    role: "Full-Stack Developer",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma ORM",
      "PostgreSQL",
      "Vitest",
    ],
    status: "In Development",
    githubVerified: true,
    githubUrl: "https://github.com/trishithagirijala9999-creator/buildflow-ai",
    repositories: [
      {
        label: "View Repository",
        url: "https://github.com/trishithagirijala9999-creator/buildflow-ai",
        isPrimary: true,
      },
    ],
    demoVerified: false,
  },
  {
    number: "02",
    id: "grameenbiz-ai",
    name: "GrameenBiz AI",
    fullTitle: "GrameenBiz AI – AI-Powered Rural Micro-Enterprise Advisory Platform",
    category: "AI / Rural Micro-Enterprise Advisory",
    platform: "Web & AI Services",
    description:
      "Developing an AI-powered advisory platform designed to support rural micro-entrepreneurs with business guidance and financial planning.",
    problem:
      "Rural micro-entrepreneurs encounter language barriers, lack access to formal business advisory services, and struggle to prepare structured financial plans for loan eligibility.",
    solution:
      "Multilingual conversational AI interface paired with structured business plan generators, simplified unit economics calculators, and vernacular market assistance.",
    features: [
      "Multilingual conversational advisory interface for rural micro-entrepreneurs",
      "Micro-enterprise financial planning & cash flow structuring tools",
      "Localized business guidance tailored to rural Indian retail and micro-markets",
      "Interactive assessment questionnaire evaluating credit readiness",
    ],
    role: "AI Interface & Application Developer",
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "AI/ML APIs",
    ],
    status: "Hackathon Project",
    githubVerified: true,
    githubUrl: "https://github.com/trishithagirijala9999-creator/GrameenBiz-AI",
    repositories: [
      {
        label: "View Repository",
        url: "https://github.com/trishithagirijala9999-creator/GrameenBiz-AI",
        isPrimary: true,
      },
    ],
    demoVerified: false,
  },
  {
    number: "03",
    id: "farmer-to-market",
    name: "AgriDirect",
    fullTitle: "AgriDirect – Farmer-to-Market Platform",
    category: "Farmer-to-Buyer Marketplace",
    platform: "Next.js & Node.js Platform",
    description:
      "Developed a farmer-to-buyer marketplace that connects farmers and buyers through product listings, inventory management, search, and order management.",
    problem:
      "Smallholder farmers in West Godavari, Andhra Pradesh depend heavily on multi-tiered commission agents and intermediaries, leading to lower farmer earnings and opaque pricing.",
    solution:
      "Engineered a bilingual, mobile-first marketplace platform enabling farmers to list harvested produce with real-time pricing and buyers to order directly with transparent contact linkages.",
    features: [
      "Produce listings with photo uploads, price indicators, and stock validation",
      "Buyer discovery catalog with category search and order management",
      "Role-based workflows for farmers, buyers, and marketplace administrators",
      "Bilingual English/Telugu interface with 61/61 backend tests verified",
    ],
    role: "Full-Stack Developer",
    stack: [
      "Next.js",
      "React",
      "JavaScript",
      "Tailwind CSS",
      "MongoDB",
      "JWT",
    ],
    status: "Completed & Verified (61/61 Tests Passed)",
    githubVerified: true,
    githubUrl: "https://github.com/trishithagirijala9999-creator/farmer-to-market",
    repositories: [
      {
        label: "View Repository",
        url: "https://github.com/trishithagirijala9999-creator/farmer-to-market",
        badge: "Primary Implementation",
        isPrimary: true,
      },
      {
        label: "Emergent Implementation",
        url: "https://github.com/trishithagirijala9999-creator/farmer-to-market99",
        badge: "Emergent Version",
      },
    ],
    demoVerified: false,
    screenshot: "https://github.com/user-attachments/assets/d1de7f54-43af-4b9b-8e7a-63a94fddef11",
  },
  {
    number: "04",
    id: "agrimarket-ai",
    name: "AgriMarket AI",
    fullTitle: "AgriMarket AI – AI-Powered Agricultural Market Intelligence Platform",
    category: "AI Agricultural Market Intelligence",
    platform: "AI Market Intelligence",
    description:
      "Working on an AI-powered agricultural market intelligence platform designed to help farmers make informed selling decisions through market insights and price discovery.",
    problem:
      "Farmers frequently harvest and sell crops without visibility into market arrivals, daily mandi price fluctuations, or regional supply dynamics, forcing them into distress sales.",
    solution:
      "Architected a decision-support platform that analyzes mandi price patterns, provides localized selling insights, and strengthens direct institutional market linkages.",
    features: [
      "Mandi price trend analysis & demand visibility architecture",
      "Regional selling window decision-support models",
      "Localized crop market advisory framework",
      "Designed for accessible deployment across regional agricultural belts",
    ],
    role: "AI Architecture & Market Logic Designer",
    stack: [
      "Python",
      "Data Analysis",
      "AI/ML APIs",
      "Market Intelligence",
    ],
    status: "Architecture & Design",
    githubVerified: false,
    demoVerified: false,
  },
  {
    number: "05",
    id: "escape-sequence",
    name: "Escape Sequence",
    fullTitle: "Escape Sequence – Python Escape Room Game",
    category: "Python Game Engineering & Algorithmic Logic",
    platform: "Python & Streamlit (Web & Terminal)",
    description:
      "Built an interactive Python escape-room game featuring puzzle-solving challenges and logical problem-solving through an engaging game experience.",
    problem:
      "Learning algorithmic control flow, state management, and conditional logic through dry exercises lacks immediate visual engagement and feedback.",
    solution:
      "Engineered an interactive multi-level escape-room game with randomized puzzle generators, session state tracking, health/lives system, and interactive game loops.",
    features: [
      "Interactive math challenges & pattern guessing algorithms",
      "Secret word puzzle with hints & randomized lucky number challenge",
      "Dynamic lives system, real-time score calculation & reward badges",
      "Dual deployment: Deployed Streamlit cloud application & PyCharm console game",
    ],
    role: "Game Designer & Python Developer",
    stack: [
      "Python",
      "Streamlit",
      "Random Module",
      "Algorithmic Logic",
    ],
    status: "Completed & Live Deployed",
    githubVerified: true,
    githubUrl: "https://github.com/trishithagirijala9999-creator/escape-room-streamlit",
    repositories: [
      {
        label: "View Repository",
        url: "https://github.com/trishithagirijala9999-creator/escape-room-streamlit",
        badge: "Streamlit App",
        isPrimary: true,
      },
    ],
    demoVerified: true,
    liveUrl: "https://escape-room-game.streamlit.app/",
  },
];

export const SKILLS_SECTION_CONTENT = {
  label: "TECHNICAL SKILLS",
  mainHeading: "Technical Skills & Toolkit",
  supportingHeading: "Languages, Web Development, Databases, AI, and Developer Tools.",
  description:
    "Categorized technical capabilities applied across academic coursework, hackathon projects, and full-stack software development.",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    description: "Core languages for algorithmic problem-solving and software development.",
    skills: [
      { name: "Python" },
      { name: "C" },
      { name: "Java" },
      { name: "JavaScript" },
      { name: "SQL" },
    ],
  },
  {
    category: "Web Development",
    description: "Frontend and full-stack web technologies for responsive applications.",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    category: "Database and Tools",
    description: "Relational/document databases, ORM modeling, version control, and testing.",
    skills: [
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Prisma ORM" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Vitest" },
    ],
  },
  {
    category: "AI",
    description: "Machine learning concepts, generative workflows, and LLM API integration.",
    skills: [
      { name: "Machine Learning" },
      { name: "Generative AI" },
      { name: "Google Gemini API" },
      { name: "Prompt Engineering" },
    ],
  },
];

export const EXPERIENCE_SECTION_CONTENT = {
  label: "EXPERIENCE",
  headingLine1: "Operations &",
  headingLine2: "Project Execution.",
  description:
    "Administrative and operational coordination experience managing client requirements, task allocation, and project delivery at Raambow Tech Solutions.",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Raambow Tech Solutions",
    role: "Administrator",
    affiliation: "Team Member",
    summary:
      "Working as an Administrator at Raambow Tech Solutions, communicating with clients, collecting and organizing project requirements, delegating tasks, monitoring milestone progress, and coordinating project completion and team payments.",
    responsibilities: [
      {
        id: "resp-1",
        step: "01",
        title: "Client Communication & Confirmation",
        description:
          "Communicate with clients after projects or deals are confirmed.",
        iconType: "communication",
      },
      {
        id: "resp-2",
        step: "02",
        title: "Requirements Gathering",
        description:
          "Collect and organize project requirements.",
        iconType: "allocation",
      },
      {
        id: "resp-3",
        step: "03",
        title: "Task Allocation",
        description:
          "Assign tasks to team members.",
        iconType: "allocation",
      },
      {
        id: "resp-4",
        step: "04",
        title: "Progress & Completion Tracking",
        description:
          "Coordinate project progress and completion.",
        iconType: "settlement",
      },
      {
        id: "resp-5",
        step: "05",
        title: "Team Settlements & Payments",
        description:
          "Coordinate team-member payments after project completion.",
        iconType: "settlement",
      },
    ],
  },
];

export const HACKATHONS_DATA: HackathonEvent[] = [
  {
    id: "sih-2026",
    number: "01",
    title: "Smart India Hackathon (SIH 2026)",
    organizer: "Ministry of Education & AICTE",
    type: "National Hackathon",
    date: "National Hackathon (Participated Twice)",
    role: "Team Participant",
    problemStatement: "Problem Statements SIH26091 & SIH26132",
    description:
      "Participated in the prestigious Smart India Hackathon twice, addressing two distinct problem statements: GrameenBiz AI (rural micro-enterprise advisory under SIH26091) and AgriMarket AI (agricultural market intelligence under SIH26132).",
    keyOutcomes: [
      "Participated twice in national-level Smart India Hackathon problem statements",
      "Engineered multilingual AI advisory prototypes for rural micro-entrepreneurs",
      "Modeled market arrival and price trend analytics for farmers",
    ],
  },
  {
    id: "google-build-with-ai",
    number: "02",
    title: "Google for Developers – Build with AI 2026",
    organizer: "Google for Developers (Hack2Skill)",
    type: "Developer Event",
    date: "Developer Initiative",
    role: "Team Participant",
    verificationUrl: "https://certificate.hack2skill.com/verify/2026H2S07SCBWAI-PS04268",
    description:
      "Participated in the Google for Developers Build with AI 2026 initiative, exploring modern developer tools, Gemini API integration, and hands-on applied AI workflows.",
    keyOutcomes: [
      "Hands-on implementation of Google Gemini API workflows",
      "Multimodal prompt architecture and structured JSON inference",
      "Earned official Hack2Skill verified participant credential",
    ],
  },
  {
    id: "forge-inspira-2025",
    number: "03",
    title: "FORGE INSPIRA 2025 – Hackathon Participation",
    organizer: "FORGE INSPIRA",
    type: "National Hackathon",
    date: "National Technical Hackathon",
    role: "Team Participant",
    description:
      "Participated in the national-level FORGE INSPIRA 2025 hackathon, collaborating in rapid engineering sprints to build functional technical solutions under time constraints.",
    keyOutcomes: [
      "Collaborated in fast-paced technical prototyping sprints",
      "Defended system architecture and technical feasibility",
      "Earned official Hackathon Participation Certificate",
    ],
  },
  {
    id: "forge-genai-workshop",
    number: "04",
    title: "Generative AI Workshop with Python – FORGE INSPIRA 2025",
    organizer: "FORGE INSPIRA 2025",
    type: "Technical Workshop",
    date: "Specialized Technical Workshop",
    role: "Attendee / Participant",
    description:
      "Specialized technical workshop covering foundational large language models, prompt engineering, Python SDKs for Generative AI, and building intelligent conversational workflows.",
    keyOutcomes: [
      "Deepened understanding of transformer architectures and tokenization",
      "Explored prompt design principles and retrieval-augmented patterns",
      "Completed hands-on Python scripting with AI endpoints",
    ],
  },
  {
    id: "ai-for-techies",
    number: "05",
    title: "AI for Techies – Python Using AI Workshop",
    organizer: "AI for Techies",
    type: "Technical Workshop",
    date: "Technical Workshop",
    role: "Attendee / Participant",
    description:
      "Developer workshop focused on accelerating Python programming productivity using AI coding models, test generation, and automated debugging workflows.",
    keyOutcomes: [
      "Integrated AI-assisted coding practices into Python workflows",
      "Applied automated unit testing and algorithmic verification",
      "Completed practical Python scripting challenges",
    ],
  },
];

export const CODING_PROFILES_DATA = [
  {
    id: "github",
    platform: "GitHub",
    handle: "trishithagirijala9999-creator",
    url: "https://github.com/trishithagirijala9999-creator",
    brandColor: "#181717",
    category: "Source Code & Projects",
    headline: "Full-Stack Web & Python Repositories",
    highlights: [
      "AgriDirect – West Godavari (Next.js, React, Tailwind, MongoDB, Node.js)",
      "Escape Sequence Streamlit Web Edition & PyCharm Terminal Game",
      "Modern Next.js & TypeScript full-stack experiments",
    ],
    verified: true,
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "aLaXIVlhpC",
    url: "https://leetcode.com/u/aLaXIVlhpC/",
    brandColor: "#FFA116",
    category: "Data Structures & Algorithms",
    headline: "Algorithmic Problem Solving",
    highlights: [
      "Active problem-solving across Arrays, Strings, and Two-Pointer logic",
      "Recursion, dynamic simulation, and condition flow",
      "Targeted preparation for technical interviews and campus placements",
    ],
    verified: true,
  },
  {
    id: "codechef",
    platform: "CodeChef",
    handle: "true_fawn",
    url: "https://www.codechef.com/users/true_fawn",
    brandColor: "#5B4638",
    category: "Competitive Programming",
    headline: "Contest Problem Solving & Logic",
    highlights: [
      "Certified in Python programming on CodeChef platform",
      "Algorithmic challenges in Python and basic complexity control",
      "Regular contest participation and algorithmic logic drills",
    ],
    verified: true,
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    handle: "Python (Basic) Certified",
    url: "https://www.hackerrank.com/certificates/10211ee079c7?utm_campaign=social-buttons&utm_medium=linkedin&utm_source=certificate_social_share&social=linkedin",
    brandColor: "#2EC866",
    category: "Domain Skill Assessment",
    headline: "Python Certified Skill Verification",
    highlights: [
      "HackerRank Python (Basic) Skill Certificate verified online",
      "Credential ID: 10211ee079c7",
      "Profile URL placeholder until full public profile link update",
    ],
    verified: true,
    isCertificateVerify: true,
  },
];

export const CONTACT_INFO: ContactInfo = {
  email: "trishithagirijala9999@gmail.com",
  phone: "+918639959979",
  phoneDisplay: "+91 86399 59979",
  whatsapp: "https://wa.me/918639959979",
  whatsappDisplay: "+91 86399 59979",
  location: "Koyyalagudem, Eluru District, Andhra Pradesh, India",
  availability: "Open for Software Engineering Internships & Campus Placements (Expected Graduation: 2028)",
  responseNote: "Typically responds within 24 hours.",
};

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    platform: "linkedin",
    url: "https://www.linkedin.com/in/trishitha-girijala-b6a99b338/",
    handle: "trishitha-girijala",
    brandColor: "#0A66C2",
    category: "Professional Network",
    description: "Professional updates, academic milestones, and engineering connect.",
  },
  {
    id: "github",
    name: "GitHub",
    platform: "github",
    url: "https://github.com/trishithagirijala9999-creator",
    handle: "trishithagirijala9999-creator",
    brandColor: "#181717",
    category: "Code & Repositories",
    description: "Open-source projects, full-stack architectures, and Python repositories.",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    platform: "leetcode",
    url: "https://leetcode.com/u/aLaXIVlhpC/",
    handle: "aLaXIVlhpC",
    brandColor: "#FFA116",
    category: "Problem Solving",
    description: "Data structures, algorithms, and technical interview problem solving.",
  },
  {
    id: "codechef",
    name: "CodeChef",
    platform: "codechef",
    url: "https://www.codechef.com/users/true_fawn",
    handle: "true_fawn",
    brandColor: "#5B4638",
    category: "Competitive Programming",
    description: "Competitive algorithmic programming and Python problem solving.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    platform: "whatsapp",
    url: "https://wa.me/918639959979",
    handle: "+91 86399 59979",
    brandColor: "#25D366",
    category: "Instant Messaging",
    description: "Direct instant messaging for internship and placement inquiries.",
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    platform: "hackerrank",
    url: "https://www.hackerrank.com/certificates/10211ee079c7",
    isPlaceholder: true,
    handle: "Certificate Verified (10211ee079c7)",
    brandColor: "#2EC866",
    category: "Domain Challenges",
    description: "Verified Python (Basic) skill certificate.",
  },
];
