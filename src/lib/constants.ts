export interface CaseStudySection {
  problem: string
  approach: string
  solution: string
  outcome: string
}

export interface DevLogEntry {
  iteration: string
  date: string
  challenge: string
  fix: string
}

export type ProjectCategory = "Full-Stack" | "Web" | "AR & 3D" | "Desktop"

export type TagTone =
  | "ink"
  | "navy"
  | "blue"
  | "red"
  | "violet"
  | "yellow"
  | "neon"

export interface ProjectProps {
  id: string
  heading: string
  subheading: string
  category: ProjectCategory
  year: string
  featured?: boolean
  description: string
  shortDescription: string
  highlights?: string[]
  imageUrl: string
  techStack: string[]
  liveDemoUrl: string
  sourceCodeUrl: string
  caseStudy: CaseStudySection
  devLog: DevLogEntry[]
}

export interface ExperienceItem {
  type: "Full-time" | "Internship"
  company: string
  location: string
  role: string
  period: string
  current?: boolean
  summary: string
}

export interface ProcessStep {
  num: string
  title: string
  description: string
}

export interface SkillGroup {
  name: string
  items: { name: string; tone: TagTone }[]
}

export const siteConfig = {
  name: "Kiran T S",
  role: "Junior Software Engineer",
  company: "Clockhash Technologies",
  location: "Thrissur, Kerala",
  workLocation: "Kochi, Kerala",
  url: "https://kirantshibu.vercel.app",
  email: "kiran.t.shibu@gmail.com",
  github: "https://github.com/git-kirants",
  linkedin: "https://linkedin.com/in/kiran-t-shibu/",
  resumePath: "/resume/Kiran_TS_2026.pdf",
  description:
    "Full-stack and DevSecOps software engineer building secure microservices, automated CI/CD pipelines, and fast web applications.",
} as const

export const techToneMap: Record<string, TagTone> = {
  "Next.js": "ink",
  TypeScript: "blue",
  JavaScript: "yellow",
  Python: "red",
  ElysiaJS: "violet",
  PostgreSQL: "navy",
  Kubernetes: "blue",
  RabbitMQ: "red",
  Redis: "red",
  Django: "navy",
  FastAPI: "neon",
  MySQL: "blue",
  Unity: "ink",
  "C#": "violet",
  ARCore: "neon",
  Blender: "yellow",
  HTML: "red",
  CSS: "blue",
  Vercel: "ink",
  Tkinter: "navy",
  cx_Freeze: "violet",
  "Unsplash API": "ink",
  "Tailwind CSS": "blue",
  "Framer Motion": "violet",
}

export const processSteps: ProcessStep[] = [
  {
    num: "01",
    title: "Scope",
    description:
      "Pin down the real constraint first: what actually breaks, what users wait on, and what can stay boring and simple.",
  },
  {
    num: "02",
    title: "Architect",
    description:
      "Split services only where contention hurts — parameterized jobs, isolated namespaces, and relational schemas that stay flat.",
  },
  {
    num: "03",
    title: "Ship",
    description:
      "Small vertical slices pushed through GitHub Actions and GitOps so real traffic tests assumptions early.",
  },
  {
    num: "04",
    title: "Harden",
    description:
      "Lock down secret boundaries, eliminate N+1 queries, replace polling noise with SSE, and automate the repetitive checks.",
  },
]

export const stackLayers: ProcessStep[] = [
  {
    num: "01",
    title: "Interface",
    description:
      "Next.js, React, Astro, and TypeScript tuned for fast initial paint, live SSE streams, and zero unnecessary client JS.",
  },
  {
    num: "02",
    title: "API Orchestration",
    description:
      "ElysiaJS (Bun), FastAPI, and Django REST handling auth, webhooks, job dispatch, and strict role boundaries.",
  },
  {
    num: "03",
    title: "Workers & State",
    description:
      "Asynchronous Python workers consuming RabbitMQ queues, Redis pub/sub caching, and PostgreSQL via Drizzle ORM.",
  },
  {
    num: "04",
    title: "Cluster & Delivery",
    description:
      "Dockerized workloads on Kubernetes with per-user namespaces, ArgoCD GitOps sync, NGINX ingress, and GitHub Actions.",
  },
]

export const experienceItems: ExperienceItem[] = [
  {
    type: "Full-time",
    company: "Clockhash Technologies",
    location: "Kochi",
    role: "Junior Software Engineer",
    period: "Feb 2025 – Present",
    current: true,
    summary:
      "Building DevSecOps platform features with Next.js, TypeScript, FastAPI, and PostgreSQL. Managing Kubernetes microservices with ArgoCD GitOps, Semgrep, Trivy, OWASP ZAP, Nuclei, and NGINX ingress.",
  },
  {
    type: "Internship",
    company: "Ziuke Infotech",
    location: "Thrissur",
    role: "Web Development Intern",
    period: "Dec 2024 – Feb 2025",
    summary:
      "Built client web applications in Django and Python — relational models, REST APIs, authentication, and responsive frontends.",
  },
  {
    type: "Internship",
    company: "Cygnus IT Solutions",
    location: "Thrissur",
    role: "Mobile App Development Intern",
    period: "Jun 2024 – Dec 2024",
    summary:
      "Shipped cross-platform Flutter apps backed by Firebase auth, real-time databases, and cloud storage, prototyping flows in Figma.",
  },
]

export const educationItem = {
  institution: "Sahrdaya College of Engineering and Technology",
  university: "APJ Abdul Kalam Technological University",
  degree: "B.Tech, Computer Science",
  period: "Oct 2021 – Jun 2025",
  score: "CGPA 7.86",
}

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    items: [
      { name: "Python", tone: "red" },
      { name: "TypeScript", tone: "blue" },
      { name: "JavaScript", tone: "yellow" },
      { name: "Java", tone: "navy" },
      { name: "C / C++", tone: "ink" },
      { name: "Dart", tone: "blue" },
    ],
  },
  {
    name: "Frontend",
    items: [
      { name: "React", tone: "blue" },
      { name: "Next.js", tone: "ink" },
      { name: "Astro", tone: "red" },
      { name: "Tailwind CSS", tone: "blue" },
      { name: "HTML / CSS", tone: "yellow" },
    ],
  },
  {
    name: "Backend & Data",
    items: [
      { name: "FastAPI", tone: "neon" },
      { name: "Django", tone: "navy" },
      { name: "Node.js", tone: "ink" },
      { name: "ElysiaJS", tone: "violet" },
      { name: "PostgreSQL", tone: "blue" },
      { name: "Drizzle ORM", tone: "neon" },
      { name: "Redis", tone: "red" },
      { name: "RabbitMQ", tone: "yellow" },
      { name: "Supabase", tone: "navy" },
      { name: "Firebase", tone: "yellow" },
    ],
  },
  {
    name: "DevOps & Craft Tools",
    items: [
      { name: "Kubernetes", tone: "blue" },
      { name: "Docker", tone: "blue" },
      { name: "ArgoCD", tone: "red" },
      { name: "GitHub Actions", tone: "ink" },
      { name: "NGINX", tone: "navy" },
      { name: "Git", tone: "red" },
      { name: "Figma", tone: "violet" },
      { name: "Unity", tone: "ink" },
      { name: "Blender", tone: "yellow" },
    ],
  },
]

export const portfolioProjects: ProjectProps[] = [
  {
    id: "hashsecured",
    heading: "HashSecured",
    subheading: "Full-stack DevSecOps SaaS platform",
    category: "Full-Stack",
    year: "2025",
    featured: true,
    shortDescription:
      "3-layer microservices platform running 10+ security scanners with K8s isolation and automated PR fixes.",
    description:
      "A 3-layer microservices platform for automated security scanning. Integrates 10+ open-source tools (Semgrep, Trivy, OWASP ZAP, Nuclei) for SAST, DAST, and infrastructure vulnerability analysis, with OpenAI-powered remediation and automated PR creation.",
    highlights: [
      "3-layer microservices: Next.js, ElysiaJS (Bun), and Python worker fleet",
      "Per-user Kubernetes namespace isolation with ephemeral K8s Secrets",
      "Real-time scan progress via Server-Sent Events over Redis pub/sub",
    ],
    imageUrl: "/imgs/projects/hashsecured.svg",
    techStack: [
      "Next.js",
      "TypeScript",
      "ElysiaJS",
      "Python",
      "PostgreSQL",
      "Kubernetes",
      "RabbitMQ",
      "Redis",
    ],
    liveDemoUrl: "https://hashsecured.com",
    sourceCodeUrl: "https://github.com/git-kirants",
    caseStudy: {
      problem:
        "Security scanning in modern DevSecOps workflows is fragmented — teams juggle disconnected tools for SAST, DAST, secrets detection, and container scanning, with no unified interface, no automated remediation, and no way to run scans at scale without blocking CI pipelines.",
      approach:
        "Designed a 3-layer microservices architecture: a Next.js frontend optimized for SSE and SEO, an ElysiaJS API layer for job orchestration on Bun with DrizzleORM and PostgreSQL, and a Python worker fleet consuming jobs from RabbitMQ. Kubernetes isolates each scan in its own namespace, while Redis caches responses and streams live status updates.",
      solution:
        "The Python backend dynamically injects GitHub App credentials into per-user Kubernetes namespaces via K8s Secrets to prevent credential exposure. A single parameterized Job template powers four distinct scan types — code (SAST), image, deployed environments (DAST), and secrets. OpenAI-powered remediation triages critical findings, pulls surrounding source context, and opens automated pull requests directly into the user's repository.",
      outcome:
        "The original monolithic Python backend became a bottleneck under concurrent scan requests, which drove the split into an ElysiaJS API layer and dedicated Python workers. Multi-environment secret boundaries across dev, staging, and production were solved via environment-scoped GitHub Actions secrets, deployed to an on-prem Kubernetes cluster with ArgoCD GitOps.",
    },
    devLog: [
      {
        iteration: "Iteration 01",
        date: "Apr 2025",
        challenge:
          "The initial plan was four separate Job manifests — one per scan type. Every resource limit change meant touching all four, and the backend needed branching logic just to pick the right file.",
        fix: "Collapsed everything into a single parameterized Job template. The Python backend resolves which tool config block to inject at dispatch time. The Job just executes whatever gets passed in.",
      },
      {
        iteration: "Iteration 02",
        date: "May 2025",
        challenge:
          "GitHub App installation tokens were passed as plain env vars directly in the Job spec — visible in cleartext inside kubectl describe pod output.",
        fix: "Moved credentials into per-user K8s Secrets created and rotated before dispatch, mounted via envFrom secretRef, and deleted on completion. The token never sits in the manifest.",
      },
      {
        iteration: "Iteration 03",
        date: "Jul 2025",
        challenge:
          "One Python server handled dispatch, polling, auth, webhooks, and OpenAI calls. Ten concurrent scans triggered a wall of 503s as DAST polling blocked the event loop.",
        fix: "Split the API surface into ElysiaJS on Bun while Python workers consume RabbitMQ independently. Redis caches scan digests so identical images never re-run unnecessarily.",
      },
      {
        iteration: "Iteration 04",
        date: "Sep 2025",
        challenge:
          "Scans take 30 seconds to 8 minutes. Five-second polling hammered API logs while showing users nothing better than a blank spinner.",
        fix: "Switched to Server-Sent Events over Redis pub/sub. Workers publish checkpoints (clone, lint, scan, remediate) straight to EventSource, closing automatically when done.",
      },
      {
        iteration: "Iteration 05",
        date: "Nov 2025",
        challenge:
          "Raw Semgrep JSON blew past the LLM context window, patches lacked surrounding lines, and PR creation failed silently if a branch existed.",
        fix: "Triage findings first: deduplicate by rule ID, filter to high/critical, cap at 10, attach ±20 lines of source context, and timestamp colliding branch names.",
      },
      {
        iteration: "Iteration 06",
        date: "Dec 2025",
        challenge:
          "Flat repo secrets let a staging deploy accidentally consume the production OpenAI key.",
        fix: "Enforced GitHub Actions environment-scoped secrets with ArgoCD GitOps sync mapping target branch directly to cluster environment boundaries.",
      },
    ],
  },
  {
    id: "homefix-hub",
    heading: "HomeFix Hub",
    subheading: "Home services marketplace",
    category: "Full-Stack",
    year: "2025",
    featured: true,
    shortDescription:
      "Multi-role Django marketplace connecting homeowners with verified service providers and live status tracking.",
    description:
      "Full-stack platform connecting homeowners with verified service providers for plumbing, electrical, and maintenance work. Features role-based access for tenants, providers, and admins, live service tracking, and secure authentication.",
    imageUrl: "/imgs/projects/homefix.svg",
    techStack: ["Django", "Python", "MySQL", "JavaScript"],
    liveDemoUrl: "#",
    sourceCodeUrl: "https://github.com/git-kirants/django-homefix",
    caseStudy: {
      problem:
        "Finding a reliable home service provider is a trust problem — homeowners can't easily vet contractors from a search result, and there's no accountability when things go wrong.",
      approach:
        "Modelled three distinct user types — tenants, providers, and admins — by extending Django's AbstractUser with a role field and writing a custom view-level decorator, keeping the schema flat around ServiceRequest.",
      solution:
        "Service tracking runs on lightweight 8-second JSON polling instead of WebSockets, eliminating Django Channels complexity while enforcing CSRF protection, password hashing, and admin provider approval.",
      outcome:
        "Working within Django's conventions proved far faster than fighting them, sharpening ORM optimization (select_related collapsing 40+ N+1 queries into a single JOIN) and session security.",
    },
    devLog: [
      {
        iteration: "Iteration 01",
        date: "Dec 2024",
        challenge:
          "Django's project/app structure and MySQL socket setup blocked day one with vague OperationalError messages.",
        fix: "Read the official docs straight through and switched MySQL host resolution from localhost to 127.0.0.1.",
      },
      {
        iteration: "Iteration 02",
        date: "Dec 2024",
        challenge:
          "Modelling tenant, provider, and admin roles without fighting Django permissions.",
        fix: "Extended AbstractUser with a role CharField and wrote a reusable @role_required decorator applied per protected view.",
      },
      {
        iteration: "Iteration 03",
        date: "Dec 2024",
        challenge:
          "Django Debug Toolbar caught 40+ N+1 queries on the service listing page.",
        fix: "Added select_related('provider', 'tenant') to collapse the entire page load into a single JOIN.",
      },
      {
        iteration: "Iteration 04",
        date: "Dec 2024",
        challenge:
          "Redirect loops, CSRF fetch errors, unverified providers logging in, and lingering sessions.",
        fix: "Fixed LOGIN_URL, wired CSRF cookies into fetch headers, gated providers behind is_verified, and set SESSION_EXPIRE_AT_BROWSER_CLOSE.",
      },
      {
        iteration: "Iteration 05",
        date: "Jan 2025",
        challenge:
          "Adding Django Channels and Daphne with two days left caused scope to spiral.",
        fix: "Replaced WebSockets with an 8-second JsonResponse poll and shipped on time.",
      },
    ],
  },
  {
    id: "revivelab",
    heading: "reviveLAB",
    subheading: "AR PC-building simulator",
    category: "AR & 3D",
    year: "2024",
    featured: true,
    shortDescription:
      "Unity and ARCore simulator guiding users step-by-step through PC hardware assembly with custom Blender 3D models.",
    description:
      "Augmented reality application for simulating PC assembly and hardware troubleshooting. Guides users step-by-step with real-time error feedback, built with Unity 2022, ARCore, C#, and custom Blender 3D models.",
    imageUrl: "/imgs/projects/revivelab.svg",
    techStack: ["Unity", "C#", "ARCore", "Blender"],
    liveDemoUrl: "#",
    sourceCodeUrl: "https://github.com/git-kirants/reviveLAB",
    caseStudy: {
      problem:
        "Learning to assemble and troubleshoot a desktop PC is intimidating without access to physical hardware, and mistakes with expensive parts carry real risk.",
      approach:
        "Combined Unity 2022.3 and AR Foundation targeting ARCore Android devices with custom-modeled CPUs, GPUs, RAM, and motherboards crafted in Blender.",
      solution:
        "Users place virtual components on any flat surface via camera tracking and follow step-by-step assembly prompts with progressive difficulty and real-time placement checks.",
      outcome:
        "Delivered an interactive educational AR experience letting enthusiasts practice assembly order and debug compatibility issues safely before touching real hardware.",
    },
    devLog: [],
  },
  {
    id: "puzzler",
    heading: "PuzzlerJigsaw",
    subheading: "Interactive jigsaw puzzle",
    category: "Web",
    year: "2024",
    shortDescription:
      "Zero-dependency mobile jigsaw built for the INFINIA 2024 treasure hunt and deployed on Vercel.",
    description:
      "A browser-based jigsaw puzzle built for the INFINIA 2024 treasure hunt event. Players solve tiered puzzles to uncover clues for event locations — lightweight vanilla HTML, CSS, and JavaScript deployed on Vercel.",
    imageUrl: "/imgs/projects/puzzler.svg",
    techStack: ["HTML", "CSS", "JavaScript", "Vercel"],
    liveDemoUrl: "https://puzzlerjigsaw.vercel.app",
    sourceCodeUrl: "https://github.com/git-kirants/puzzlerjigsaw",
    caseStudy: {
      problem:
        "The INFINIA 2024 treasure hunt needed a zero-install mobile web challenge participants could open quickly on congested event networks.",
      approach:
        "Built with zero-dependency HTML, CSS, and JavaScript hosted statically on Vercel for instant load times.",
      solution:
        "Created a responsive tile-based jigsaw interface with difficulty levels, reset/submit controls, and clue reveals upon completion.",
      outcome:
        "Ran smoothly on attendees' phones throughout the live event with minimal bundle size and instant static hosting.",
    },
    devLog: [],
  },
  {
    id: "SplashPaper",
    heading: "SplashPaper",
    subheading: "Desktop wallpaper fetcher",
    category: "Desktop",
    year: "2024",
    shortDescription:
      "Python desktop utility pulling high-res Unsplash photography and applying wallpapers in one click.",
    description:
      "A desktop utility that fetches curated high-resolution wallpapers from the Unsplash API and lets users apply them directly as their desktop background. Built with Python, Tkinter, and cx_Freeze.",
    imageUrl: "/imgs/projects/splashpaper.svg",
    techStack: ["Python", "Tkinter", "cx_Freeze", "Unsplash API"],
    liveDemoUrl: "https://github.com/git-kirants/SplashPaper/releases",
    sourceCodeUrl: "https://github.com/git-kirants/SplashPaper",
    caseStudy: {
      problem:
        "Refreshing desktop wallpapers manually means juggling browser tabs, downloads, and display settings.",
      approach:
        "Used Python's built-in Tkinter GUI toolkit connected to the Unsplash API and packaged standalone binaries with cx_Freeze.",
      solution:
        "Provides a compact desktop window to browse fresh Unsplash photos and set selected images directly as the system wallpaper.",
      outcome:
        "Shipped downloadable release builds via GitHub Releases, deepening hands-on work with API integration and Python packaging.",
    },
    devLog: [],
  },
  {
    id: "GrapesGenix",
    heading: "GrapesGenix",
    subheading: "Corporate website",
    category: "Web",
    year: "2025",
    shortDescription:
      "Responsive corporate website built with Next.js, Tailwind CSS, and crisp motion choreography.",
    description:
      "A responsive corporate website built with Next.js, Tailwind CSS, and Framer Motion — focused on crisp layout hierarchy, smooth motion choreography, and fast page loads.",
    imageUrl: "/imgs/projects/grapesgenix.svg",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    liveDemoUrl: "https://grapesgenix.com",
    sourceCodeUrl: "https://github.com/git-kirants/grapesgenixwebsite",
    caseStudy: {
      problem:
        "GrapesGenix needed a modern responsive web presence presenting its brand clearly across desktop and mobile screens.",
      approach:
        "Selected Next.js and Tailwind CSS for fast static/SSR delivery, paired with restrained motion transitions.",
      solution:
        "Structured clean landing sections, adaptive mobile layouts, and semantic SEO markup without hurting load speed.",
      outcome:
        "Delivered a polished, production-deployed corporate website with responsive layouts and snappy feedback.",
    },
    devLog: [],
  },
]
