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

export interface ProjectProps {
  id: string
  heading: string
  subheading: string
  category: ProjectCategory
  year: string
  featured?: boolean
  description: string
  highlights?: string[]
  imageUrl: string
  techStack: string[]
  liveDemoUrl: string
  sourceCodeUrl: string
  caseStudy: CaseStudySection
  devLog: DevLogEntry[]
}

export interface ExperienceItem {
  company: string
  location: string
  role: string
  period: string
  current?: boolean
  summary: string[]
}

export interface EducationItem {
  institution: string
  university: string
  degree: string
  period: string
  score: string
}

export interface SkillItem {
  name: string
  icon: string
}

export interface SkillCategory {
  name: string
  items: SkillItem[]
}

export const siteConfig = {
  name: "Kiran T S",
  monogram: "KTS",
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

export const experienceItems: ExperienceItem[] = [
  {
    company: "Clockhash Technologies",
    location: "Kochi",
    role: "Junior Software Engineer",
    period: "Feb 2025 — Present",
    current: true,
    summary: [
      "Develop and maintain DevSecOps platform features using Next.js, TypeScript, FastAPI, and PostgreSQL.",
      "Deploy and manage containerized microservices on Kubernetes with ArgoCD for GitOps and GitHub Actions for CI/CD.",
      "Integrate security scanning tools (Semgrep, Trivy, OWASP ZAP, Nuclei) for SAST, DAST, and infrastructure analysis.",
      "Optimize application performance, resolve NGINX ingress issues, and improve frontend responsiveness.",
    ],
  },
  {
    company: "Ziuke Infotech Private Limited",
    location: "Thrissur",
    role: "Web Development Intern",
    period: "Dec 2024 — Feb 2025",
    summary: [
      "Built web applications using Django and Python with responsive frontend designs and scalable backend architecture.",
      "Implemented relational database models, REST APIs, and authentication systems for client projects.",
    ],
  },
  {
    company: "Cygnus IT Solutions",
    location: "Thrissur",
    role: "Mobile Application Development Intern",
    period: "Jun 2024 — Dec 2024",
    summary: [
      "Developed cross-platform mobile applications in Flutter with Firebase auth, real-time databases, and cloud storage.",
      "Created wireframes and interactive prototypes in Figma to gather stakeholder feedback and iterate on designs.",
    ],
  },
]

export const educationItem: EducationItem = {
  institution: "Sahrdaya College of Engineering and Technology",
  university: "APJ Abdul Kalam Technological University",
  degree: "Bachelor of Technology (B.Tech)",
  period: "Oct 2021 — Jun 2025",
  score: "CGPA 7.86",
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    items: [
      { name: "Python", icon: "IconBrandPython" },
      { name: "TypeScript", icon: "IconBrandTypescript" },
      { name: "JavaScript", icon: "IconBrandJavascript" },
      { name: "Java", icon: "IconCoffee" },
      { name: "C/C++", icon: "IconCode" },
      { name: "Dart", icon: "IconBrandFlutter" },
    ],
  },
  {
    name: "Frontend",
    items: [
      { name: "React", icon: "IconBrandReact" },
      { name: "Next.js", icon: "IconBrandNextjs" },
      { name: "Tailwind CSS", icon: "IconBrandTailwind" },
      { name: "HTML/CSS", icon: "IconBrandHtml5" },
    ],
  },
  {
    name: "Backend & Data",
    items: [
      { name: "Django", icon: "IconBrandDjango" },
      { name: "FastAPI", icon: "IconBolt" },
      { name: "Node.js", icon: "IconBrandNodejs" },
      { name: "ElysiaJS", icon: "IconServer" },
      { name: "PostgreSQL", icon: "IconDatabase" },
      { name: "Drizzle ORM", icon: "IconStack2" },
      { name: "Supabase", icon: "IconBrandSupabase" },
      { name: "Firebase", icon: "IconBrandFirebase" },
    ],
  },
  {
    name: "DevOps & Tools",
    items: [
      { name: "Docker", icon: "IconBrandDocker" },
      { name: "Kubernetes", icon: "IconHexagons" },
      { name: "ArgoCD", icon: "IconGitBranch" },
      { name: "GitHub Actions", icon: "IconBrandGithub" },
      { name: "NGINX", icon: "IconServer2" },
      { name: "Git", icon: "IconBrandGit" },
      { name: "Figma", icon: "IconBrandFigma" },
      { name: "Unity", icon: "IconBrandUnity" },
      { name: "Blender", icon: "IconBox" },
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
    description:
      "A 3-layer microservices platform for automated security scanning. Integrates 10+ open-source tools (Semgrep, Trivy, OWASP ZAP, Nuclei) for SAST, DAST, and infrastructure vulnerability analysis, with OpenAI-powered remediation and automated PR creation.",
    highlights: [
      "3-layer microservices: Next.js, ElysiaJS (Bun), and Python worker fleet",
      "Per-user Kubernetes namespace isolation with ephemeral K8s Secrets",
      "Real-time scan progress via Server-Sent Events over Redis pub/sub",
    ],
    imageUrl: "/imgs/projects/hashsecured.png",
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
          "The initial plan was four separate Job manifests — one per scan type. Every resource limit change meant touching all four, and the backend needed branching logic just to pick the right file. It was duplication from day one.",
        fix: "Collapsed everything into a single parameterized Job template. The Python backend resolves which tool config block to inject at dispatch time. The Job itself doesn't know what it's running — it just executes whatever gets passed in.",
      },
      {
        iteration: "Iteration 02",
        date: "May 2025",
        challenge:
          "GitHub App installation tokens were being passed as plain env vars directly in the Job spec. I noticed when debugging a failed job and saw the token sitting in kubectl describe pod output, in cleartext.",
        fix: "Moved credentials into K8s Secrets scoped per user namespace. The backend creates or rotates the Secret before dispatching, the Job references it via envFrom secretRef, and a cleanup step deletes it after completion. The token never appears in the manifest.",
      },
      {
        iteration: "Iteration 03",
        date: "Jul 2025",
        challenge:
          "Everything ran through one Python server — dispatch, polling, auth, webhooks, OpenAI calls. A load test with 10 concurrent scans produced a wall of 503s. Long-running DAST polling was blocking the event loop and starving the job dispatcher.",
        fix: "Split into two layers: ElysiaJS handles the API surface and job publishing, Python workers consume from RabbitMQ independently. Redis caches scan results so identical image digests don't trigger redundant re-runs.",
      },
      {
        iteration: "Iteration 04",
        date: "Sep 2025",
        challenge:
          "Scans take 30 seconds to 8 minutes depending on type. The UI showed a blank spinner and polled every 5 seconds. Users had no sense of progress, and the polling was adding noise to API logs for no useful signal.",
        fix: "Server-Sent Events over a Redis pub/sub channel. The frontend opens an EventSource when a scan starts; workers publish tool-level checkpoints (clone, lint, scan, remediate) as events. The connection closes automatically on completion or error. No WebSocket needed.",
      },
      {
        iteration: "Iteration 05",
        date: "Nov 2025",
        challenge:
          "The remediation pipeline fed raw scan output directly to GPT-4. Semgrep's verbose JSON blew past the context window, generated patches lacked surrounding code context, and PR creation failed silently when a branch already existed.",
        fix: "Triage findings before the LLM: deduplicate by rule ID, filter to high and critical severity, cap at 10 per call. Pull ±20 lines of actual file content around each finding for context. PR creation now handles existing branches by appending a timestamp suffix rather than failing.",
      },
      {
        iteration: "Iteration 06",
        date: "Dec 2025",
        challenge:
          "Three environments, flat repo secrets. A staging deploy accidentally used the production OpenAI key because the workflow wasn't enforcing environment boundaries. Expensive to notice.",
        fix: "GitHub Actions environment-scoped secrets — each environment has its own secret namespace only accessible when the workflow targets it explicitly. ArgoCD handles GitOps deployment to the on-prem cluster. Target branch determines the environment at deploy time automatically.",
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
    description:
      "Full-stack platform connecting homeowners with verified service providers for plumbing, electrical, and maintenance work. Features role-based access for tenants, providers, and admins, live service tracking, and secure authentication.",
    imageUrl: "/imgs/projects/homefix.png",
    techStack: ["Django", "Python", "MySQL", "JavaScript"],
    liveDemoUrl: "#",
    sourceCodeUrl: "https://github.com/git-kirants/django-homefix",
    caseStudy: {
      problem:
        "Finding a reliable home service provider is a trust problem — homeowners can't easily vet contractors from a search result, and there's no accountability when things go wrong. HomeFix Hub brings verification, booking, and status tracking into one place.",
      approach:
        "Modelled three distinct user types — tenants, providers, and admins — by extending Django's AbstractUser with a role field and a custom view-level decorator. Kept the schema relational around a core ServiceRequest object and used select_related() to eliminate N+1 queries early.",
      solution:
        "Service tracking runs on lightweight 8-second JSON polling instead of WebSockets, eliminating the complexity of Django Channels while keeping status dashboards responsive. Role boundaries, CSRF protection, password hashing, and admin approval workflows are enforced across views and templates.",
      outcome:
        "Working within Django's conventions proved far faster than fighting them. The project sharpened practical skills in ORM query optimization, relational modeling, session security, and keeping real-time requirements pragmatically scoped.",
    },
    devLog: [
      {
        iteration: "Iteration 01",
        date: "Dec 2024",
        challenge:
          "Coming from Flask, Django's project/app structure and MySQL setup both blocked me on day one. I kept hitting OperationalError with no useful message and didn't understand why two settings files existed.",
        fix: "Read the official docs properly instead of jumping between tutorials. The MySQL fix was a host mismatch — 127.0.0.1 instead of localhost for socket resolution. Small thing, two days lost.",
      },
      {
        iteration: "Iteration 02",
        date: "Dec 2024",
        challenge:
          "Modelling tenant, provider, and admin roles without a clear pattern. I tried a separate profile model first, then got confused between AbstractUser and AbstractBaseUser, and couldn't get permissions to actually respect the roles.",
        fix: "AbstractUser with a role CharField and a small custom decorator — @role_required('provider') — that checks request.user.role on every protected view. One decorator, dropped wherever needed.",
      },
      {
        iteration: "Iteration 03",
        date: "Dec 2024",
        challenge:
          "Django debug toolbar showed 40+ queries on the service listing page. Every row was hitting the DB again to fetch its provider's name — classic N+1 I didn't know I was writing.",
        fix: "select_related('provider', 'tenant') collapsed everything into a single JOIN. Spent an afternoon understanding select_related vs prefetch_related — now one of my favourite parts of the ORM.",
      },
      {
        iteration: "Iteration 04",
        date: "Dec 2024",
        challenge:
          "Auth kept breaking in edge cases: redirect loops, CSRF errors on fetch calls, providers registering without verification, and sessions persisting after logout.",
        fix: "Fixed LOGIN_URL, sent CSRF token in fetch headers via a cookie helper, added an is_verified field with a pending state, and tightened session config with SESSION_EXPIRE_AT_BROWSER_CLOSE.",
      },
      {
        iteration: "Iteration 05",
        date: "Jan 2025",
        challenge:
          "The spec said real-time service tracking. I started setting up Django Channels and Daphne with two days left on the project and immediately felt the scope spiral.",
        fix: "Polling. A fetch call every 8 seconds against a lightweight JsonResponse endpoint. Providers update a status field, the badge swaps on the frontend. Users don't notice the window. Shipped on time.",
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
    description:
      "Augmented reality application for simulating PC assembly and hardware troubleshooting. Guides users step-by-step with real-time error feedback, built with Unity 2022, ARCore, C#, and custom Blender 3D models.",
    imageUrl: "/imgs/projects/portfolio-reviveLab.png",
    techStack: ["Unity", "C#", "ARCore", "Blender"],
    liveDemoUrl: "#",
    sourceCodeUrl: "https://github.com/git-kirants/reviveLAB",
    caseStudy: {
      problem:
        "Learning to assemble and troubleshoot a desktop PC is intimidating without access to physical hardware, and mistakes with expensive components carry real risk.",
      approach:
        "Combined Unity 2022.3 and the AR Foundation framework targeting ARCore-supported Android devices (Android 7.0+) with custom-modeled CPUs, GPUs, RAM, and motherboards crafted in Blender.",
      solution:
        "Users place virtual PC components on any flat physical surface via camera tracking and follow step-by-step assembly prompts with progressive difficulty and real-time placement accuracy feedback.",
      outcome:
        "Delivered an interactive educational AR experience that lets enthusiasts visualize hardware layouts, practice component order, and debug assembly mistakes safely before touching real parts.",
    },
    devLog: [],
  },
  {
    id: "puzzler",
    heading: "PuzzlerJigsaw",
    subheading: "Interactive jigsaw puzzle",
    category: "Web",
    year: "2024",
    description:
      "A browser-based jigsaw puzzle built for the INFINIA 2024 treasure hunt event. Players solve tiered puzzles to uncover clues for event locations — lightweight vanilla HTML, CSS, and JavaScript deployed on Vercel.",
    imageUrl: "/imgs/projects/portfolio-puzzlerapp.png",
    techStack: ["HTML", "CSS", "JavaScript", "Vercel"],
    liveDemoUrl: "https://puzzlerjigsaw.vercel.app",
    sourceCodeUrl: "https://github.com/git-kirants/puzzlerjigsaw",
    caseStudy: {
      problem:
        "The INFINIA 2024 treasure hunt needed a quick, zero-install interactive web challenge that participants could open directly on mobile browsers to unlock location clues.",
      approach:
        "Chose zero-dependency HTML, CSS, and JavaScript hosted on Vercel to guarantee fast load times and reliable mobile performance even on congested event networks.",
      solution:
        "Built a responsive tile-based jigsaw interface with difficulty levels, reset and submit controls, and instant clue reveals upon completing the puzzle.",
      outcome:
        "Ran smoothly on participants' phones throughout the live event with minimal bundle size and instant static hosting on Vercel.",
    },
    devLog: [],
  },
  {
    id: "SplashPaper",
    heading: "SplashPaper",
    subheading: "Desktop wallpaper fetcher",
    category: "Desktop",
    year: "2024",
    description:
      "A desktop utility that fetches curated high-resolution wallpapers from the Unsplash API and lets users apply them directly as their desktop background. Built with Python, Tkinter, and cx_Freeze.",
    imageUrl: "/imgs/projects/portfolio-splashpaper.png",
    techStack: ["Python", "Tkinter", "cx_Freeze", "Unsplash API"],
    liveDemoUrl: "https://github.com/git-kirants/SplashPaper/releases",
    sourceCodeUrl: "https://github.com/git-kirants/SplashPaper",
    caseStudy: {
      problem:
        "Finding clean, high-resolution desktop wallpapers manually means jumping through browser tabs, downloads, and system display settings every time you want a refresh.",
      approach:
        "Built a compact desktop app using Python's built-in Tkinter GUI toolkit connected to the Unsplash API, keeping the footprint light and packaged cleanly with cx_Freeze for easy distribution.",
      solution:
        "Provides a straightforward desktop interface for browsing fresh Unsplash photography and applying selected images directly as the system wallpaper without manual file management.",
      outcome:
        "Shipped standalone release builds via GitHub Releases, providing hands-on experience with API consumption, desktop GUI layout, and binary packaging in Python.",
    },
    devLog: [],
  },
  {
    id: "GrapesGenix",
    heading: "GrapesGenix",
    subheading: "Corporate website",
    category: "Web",
    year: "2025",
    description:
      "A responsive corporate website built with Next.js, Tailwind CSS, and Framer Motion — focused on crisp layout hierarchy, smooth motion choreography, and fast page loads.",
    imageUrl: "/imgs/projects/grapesgenix.png",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    liveDemoUrl: "https://grapesgenix.com",
    sourceCodeUrl: "https://github.com/git-kirants/grapesgenixwebsite",
    caseStudy: {
      problem:
        "GrapesGenix needed a modern, responsive web presence that presented its brand cleanly across desktop and mobile screens while keeping navigation fast and straightforward.",
      approach:
        "Built on Next.js and Tailwind CSS for fast static/SSR delivery and maintainable responsive styling, paired with restrained Framer Motion transitions for subtle polish.",
      solution:
        "Structured clear landing sections, adaptive mobile layouts, and SEO-friendly semantic markup with lightweight animations that enhance flow without hurting load speed.",
      outcome:
        "Delivered a polished, production-deployed corporate site with clean responsiveness and snappy interactive feedback.",
    },
    devLog: [],
  },
]
