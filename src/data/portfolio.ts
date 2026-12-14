export const PROFILE = {
  name: "Saksham Kasar",
  shortName: "SK",
  title: "Full-Stack & Cloud Software Engineer",
  heroIntro:
    "Building scalable web applications, intelligent AI solutions, and cloud-powered digital products.",
  heroDescription:
    "I am an AI & Data Science undergraduate passionate about full-stack development, cloud engineering, and artificial intelligence. I enjoy solving real-world problems through technology and building useful products.",
  location: "Pune, Maharashtra, India",
  email: "sakshamkasar@gmail.com",
  linkedin: "https://www.linkedin.com/in/saksham-kasar-a6a840354/",
  github: "https://github.com/Saksham4687",
  photoPath: "/assets/saksham-kasar.jpg",
  resumePath: "/assets/saksham-kasar-resume.pdf",
  resumeFilename: "saksham-kasar-resume.pdf",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
] as const;

export const ABOUT_PARAGRAPHS = [
  "Saksham Kasar is a Full-Stack & Cloud Software Engineer and an Artificial Intelligence and Data Science undergraduate at Marathwada Mitra Mandal's Institute of Technology, Pune.",
  "He has hands-on experience in building and deploying full-stack web applications, AI-powered systems, RAG applications, and cloud infrastructure using AWS.",
  "During his software engineering internship at Rivexta Technologies LLP, he worked on scalable REST APIs, role-based authentication, responsive dashboards, AI-powered student query resolution, and cloud optimization.",
  "He has experience working with technologies including React, Node.js, Express, Python, JavaScript, AWS, Docker, and AI APIs.",
  "He is also the Founder of Rivexta Technologies, where he is interested in building innovative digital products and intelligent software solutions.",
  "His goal is to build scalable software products and contribute to impactful technology projects.",
] as const;

export const ABOUT_HIGHLIGHTS = [
  {
    label: "Cloud Optimization",
    value: "82% Cost Cut",
    detail: "AWS resource auditing & IAM hardening at Rivexta Technologies LLP",
  },
  {
    label: "Entrepreneurship",
    value: "Founder",
    detail: "Rivexta Technologies — building intelligent software products",
  },
  {
    label: "Core Stack",
    value: "Full-Stack · Cloud · AI",
    detail: "React, Node.js, AWS, Docker, RAG & Google Gemini APIs",
  },
  {
    label: "Location",
    value: "Pune, India",
    detail: "B.E. AI & Data Science undergraduate (2024–2028)",
  },
] as const;

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  technologies: string[];
  achievements: {
    text: string;
    metric?: string;
  }[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Engineering Intern (Full-Stack & Cloud)",
    company: "Rivexta Technologies LLP",
    location: "Pune, India",
    duration: "January 2026 – July 2026",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "Google Gemini API",
      "AWS EC2",
      "S3",
      "IAM",
      "Docker",
      "CI/CD",
    ],
    achievements: [
      {
        text: "Built and deployed a full-stack Student Internship Portal from scratch alongside a senior developer.",
        metric: "50%+ faster onboarding",
      },
      {
        text: "Designed scalable REST APIs and role-based authentication (RBAC) for secure multi-role access.",
        metric: "Scalable RBAC",
      },
      {
        text: "Developed responsive dashboards and intuitive student onboarding workflows.",
        metric: "Responsive UI",
      },
      {
        text: "Optimized AWS infrastructure through resource auditing, right-sizing, caching, and least-privilege IAM policies.",
        metric: "82% spend reduced",
      },
      {
        text: "Developed an AI-powered student query resolution system using the Google Gemini API with structured prompt engineering.",
        metric: "70%+ automated",
      },
      {
        text: "Automated production deployments using Docker containerization and build-test-deploy CI/CD pipelines.",
        metric: "60% faster · 99.9% uptime",
      },
    ],
  },
];

export interface EducationItem {
  level: string;
  degree: string;
  institution: string;
  location: string;
  period?: string;
  status: string;
}

export const EDUCATION: EducationItem[] = [
  {
    level: "Bachelor of Engineering",
    degree: "Artificial Intelligence and Data Science",
    institution: "Marathwada Mitra Mandal's Institute of Technology",
    location: "Lohgaon, Pune",
    period: "2024 – 2028",
    status: "Currently pursuing undergraduate engineering education.",
  },
  {
    level: "12th Standard",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "R.J. Junior College",
    location: "Chalisgaon",
    period: "2022 – 2024",
    status: "Completed higher secondary education.",
  },
  {
    level: "10th Standard",
    degree: "Secondary School Certificate (SSC)",
    institution: "A.B. Boys High School",
    location: "Chalisgaon",
    period: "Completed 2022",
    status: "Completed secondary school education.",
  },
];

export interface SkillCategory {
  title: string;
  iconName: "code" | "layers" | "database" | "brain" | "cloud" | "terminal";
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "code",
    skills: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frontend & Backend",
    iconName: "layers",
    skills: [
      "React",
      "Node.js",
      "Express.js",
      "Spring Boot",
      "FastAPI",
      "Django",
      "Flask",
      "REST APIs",
    ],
  },
  {
    title: "Databases",
    iconName: "database",
    skills: ["PostgreSQL", "MySQL", "Redis"],
  },
  {
    title: "AI & Machine Learning",
    iconName: "brain",
    skills: [
      "Google Gemini API",
      "OpenAI API",
      "LangChain",
      "RAG",
      "Prompt Engineering",
      "Vector Embeddings",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "Cloud Technologies",
    iconName: "cloud",
    skills: ["AWS EC2", "S3", "Amplify", "Lambda", "IAM", "RDS"],
  },
  {
    title: "DevOps & Tools",
    iconName: "terminal",
    skills: [
      "Docker",
      "Kubernetes Basics",
      "GitHub Actions",
      "Linux",
      "Git",
      "GitHub",
      "Postman",
    ],
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  tag: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Build RAG (Retrieval-Augmented Generation)",
    issuer: "IBM",
    tag: "Generative AI & RAG",
  },
  {
    title: "Generative AI",
    issuer: "Amazon Web Services (AWS)",
    tag: "Cloud AI Foundations",
  },
];

export interface AchievementItem {
  title: string;
  event: string;
  rank: string;
  detail: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Second Rank",
    event: "Innovision 2026",
    rank: "2nd",
    detail: "Recognized for technical innovation and engineering execution.",
  },
  {
    title: "Winner",
    event: "Techno Sci 2024",
    rank: "1st",
    detail: "First place for building and presenting an impactful tech project.",
  },
  {
    title: "Second Place",
    event: "Vibethon (24-Hour Hackathon)",
    rank: "2nd",
    detail: "Built and pitched a working software solution under 24 hours.",
  },
];
