export interface CaseStudySection {
  problem: string;
  approach: string;
  solution: string;
  outcome: string;
}

export interface DevLogEntry {
  iteration: string;
  date: string;
  challenge: string;
  fix: string;
}

export interface ProjectProps {
  id: string;
  heading: string;
  subheading: string;
  description: string;
  imageUrl: string;
  techStack: string[];
  liveDemoUrl: string;
  sourceCodeUrl: string;
  caseStudy: CaseStudySection;
  devLog: DevLogEntry[];
}

export const techCardsItems = [
  // Languages
  { name: "Python", description: "Backend & Scripting", icon: "IconBrandPython" },
  { name: "TypeScript", description: "Typed JavaScript", icon: "IconBrandTypescript" },
  { name: "JavaScript", description: "Web Development", icon: "IconBrandJavascript" },
  { name: "Java", description: "Enterprise Apps", icon: "IconCoffee" },
  { name: "C/C++", description: "System Programming", icon: "IconCode" },
  { name: "Dart", description: "Mobile Development", icon: "IconBrandFlutter" },
  // Frontend
  { name: "React", description: "UI Library", icon: "IconBrandReact" },
  { name: "Next.js", description: "React Framework", icon: "IconBrandNextjs" },
  { name: "Tailwind CSS", description: "Styling Framework", icon: "IconBrandTailwind" },
  { name: "HTML/CSS", description: "Web Fundamentals", icon: "IconBrandHtml5" },
  // Backend
  { name: "Django", description: "Python Framework", icon: "IconBrandDjango" },
  { name: "FastAPI", description: "Modern Python API", icon: "IconBolt" },
  { name: "Node.js", description: "JS Runtime", icon: "IconBrandNodejs" },
  { name: "ElysiaJS", description: "Bun Framework", icon: "IconServer" },
  { name: "PostgreSQL", description: "Relational DB", icon: "IconDatabase" },
  { name: "Supabase", description: "Backend as a Service", icon: "IconBrandSupabase" },
  { name: "Firebase", description: "Mobile Platform", icon: "IconBrandFirebase" },
  // DevOps & Tools
  { name: "Docker", description: "Containerization", icon: "IconBrandDocker" },
  { name: "Kubernetes", description: "Orchestration", icon: "IconHexagons" },
  { name: "ArgoCD", description: "GitOps", icon: "IconGitBranch" },
  { name: "GitHub Actions", description: "CI/CD", icon: "IconBrandGithub" },
  { name: "NGINX", description: "Web Server", icon: "IconServer2" },
  { name: "Git", description: "Version Control", icon: "IconBrandGit" },
  { name: "Figma", description: "Design Tool", icon: "IconBrandFigma" },
  { name: "Blender", description: "3D Modeling", icon: "IconBox" },
];

export const portfolioProjects: ProjectProps[] = [
  {
    id: "hashsecured",
    heading: "HashSecured",
    subheading: "Full-stack DevSecOps SaaS platform",
    description:
      "A 3-layer microservices platform for automated security scanning. Integrates 10+ open-source tools (Semgrep, Trivy, OWASP ZAP, Nuclei) for SAST, DAST, and infrastructure vulnerability analysis, with OpenAI-powered remediation and automated PR creation.",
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
        "Security scanning in modern DevSecOps workflows is fragmented — teams juggle multiple disconnected tools for SAST, DAST, secrets detection, and container scanning, with no unified interface, no automated remediation, and no way to run scans at scale without blocking CI pipelines.",
      approach:
        "Designed a 3-layer microservices architecture: a Next.js frontend optimized for SSE and SEO, an ElysiaJS API layer for job orchestration, and a Python worker fleet that consumes jobs from RabbitMQ. Kubernetes was chosen to isolate each scan in its own namespace, ensuring security boundaries between user jobs. Redis handles caching to reduce redundant scan overhead across the pipeline.",
      solution:
        "The Python backend dynamically injects GitHub App credentials into per-user Kubernetes namespaces, with sensitive fields stored in K8s Secrets to prevent credential exposure. A single Job template was engineered to support four distinct scan types — code (SAST), image, deployed environments (DAST), and secrets — by parameterizing the template at runtime. OpenAI-powered remediation analyzes scan output and generates actionable fixes, then opens automated PRs directly into the user's repository.",
      outcome:
        "The original monolithics Python backend became a bottleneck under concurrent scan requests, which drove the split into an ElysiaJS API layer and dedicated Python workers. Multi-environment secret management across dev, staging, and production was solved through environment-scoped secret injection in the CI/CD pipeline. The system is deployed on an on-prem Kubernetes cluster via ArgoCD with GitHub Actions handling CI/CD, written entirely from scratch.",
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
  description:
    "Full-stack platform connecting homeowners with verified service providers. Features role-based access for tenants, providers, and admins, real-time service tracking, and secure payment processing.",
  imageUrl: "/imgs/projects/homefix.png",
  techStack: ["Django", "Python", "MySQL", "JavaScript"],
  liveDemoUrl: "#",
  sourceCodeUrl: "https://github.com/git-kirants",
  caseStudy: {
    problem:
      "Finding a reliable home service provider is a trust problem — you can't vet someone from a Google search, and there's no accountability when things go wrong. HomeFix Hub puts verification, booking, and status tracking in one place so homeowners stop making decisions blind and providers stop losing jobs to word-of-mouth alone.",
    approach:
      "I modelled three distinct user types — tenants, providers, and admins — by extending Django's AbstractUser with a role field and writing a custom decorator for view-level access control. The data model centres on a ServiceRequest object that both sides of the marketplace read from, with a status field driving the entire lifecycle. I kept the schema flat and relied on select_related() to avoid N+1 queries rather than denormalising early.",
    solution:
      "Service tracking runs on lightweight polling rather than WebSockets — an 8-second fetch interval hitting a JSON endpoint is invisible to users and eliminated the complexity of Django Channels entirely. The three-role system is enforced at both the decorator and template level: providers land on a verification-pending screen until an admin approves them, and tenants only ever see their own requests. Django's built-in admin handled 80% of the back-office needs with minimal customisation.",
    outcome:
      "Building a marketplace in Django taught me that the framework's conventions exist for a reason — fighting them costs time, following them is fast. I'd reach for Django REST Framework from day one next time instead of rolling JSON responses by hand, write tests alongside features rather than after the fact, and pull business logic out of views into a proper service layer earlier. The ORM is genuinely excellent once you understand select_related vs prefetch_related.",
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
    description:
      "Augmented reality application for simulating PC building and hardware troubleshooting. Step-by-step assembly guidance with real-time error detection, built with Unity, ARCore, and custom Blender models.",
    imageUrl: "/imgs/projects/portfolio-reviveLab.png",
    techStack: ["Unity", "C#", "ARCore", "Blender"],
    liveDemoUrl: "https://github.com/git-kirants/reviveLAB",
    sourceCodeUrl: "https://github.com/git-kirants/reviveLAB",
    caseStudy: {
      problem: "Placeholder: What problem does an AR PC-building simulator solve? Who is the target user and what gap does it fill?",
      approach: "Placeholder: How did you approach the ARCore integration with Unity? What were the challenges with 3D model creation in Blender for AR use?",
      solution: "Placeholder: How does the step-by-step assembly guidance work technically? How is real-time error detection implemented in C#?",
      outcome: "Placeholder: What did you learn about AR development? What were the biggest technical hurdles and how did you overcome them?",
    },
    devLog: [
      {
        iteration: "Iteration 01",
        date: "Jun 2024",
        challenge: "Placeholder: A challenge in AR development — ARCore tracking, Unity performance, or Blender model optimization for mobile.",
        fix: "Placeholder: How you worked around it.",
      },
      {
        iteration: "Iteration 02",
        date: "Aug 2024",
        challenge: "Placeholder: Step-by-step assembly logic, error detection in C#, or hardware compatibility visualization.",
        fix: "Placeholder: The approach and outcome.",
      },
    ]
  },
  {
    id: "puzzler",
    heading: "PuzzlerJigsaw",
    subheading: "Interactive jigsaw puzzle",
    description:
      "A jigsaw puzzle created for the treasure hunt event of INFINIA 2024. Players solve the puzzle to reveal clues for various locations in the event. Built with HTML, CSS, and JavaScript, and hosted on Vercel.",
    imageUrl: "/imgs/projects/portfolio-puzzlerapp.png",
    techStack: ["HTML", "CSS", "JavaScript", "Vercel"],
    liveDemoUrl: "https://puzzlerpuzzle.vercel.app",
    sourceCodeUrl: "https://github.com/git-kirants/puzzlerjigsaw",
    caseStudy: {
      problem: "Placeholder: Describe the core problem PuzzlerJigsaw was built to solve. What pain point existed in digital puzzles?",
      approach: "Placeholder: Walk through the design decisions. Why HTML/CSS/JS? How was the jigsaw logic implemented?",
      solution: "Placeholder: Explain how the game functions. How are pieces moved and snapped into place? How is the win condition handled?",
      outcome: "Placeholder: What was the reception? What did you learn about interactive web development?",
    },
    devLog: [
      {
        iteration: "Iteration 01",
        date: "Oct 2024",
        challenge: "Placeholder: Challenge with jigsaw logic or piece snapping.",
        fix: "Placeholder: The solution.",
      },
    ]
  },
  {
    id: "SplashPaper",
    heading: "SplashPaper",
    subheading: "Desktop wallpaper fetcher",
    description:
      "A desktop application that fetches the latest wallpapers from Unsplash and allows users to set them as their desktop background. Built with Python, Tkinter for the interface, and cx_Freeze for packaging.",
    imageUrl: "/imgs/projects/portfolio-splashpaper.png",
    techStack: ["Python", "Tkinter", "cx_Freeze", "Unsplash API"],
    liveDemoUrl: "https://github.com/git-kirants/SplashPaper/releases",
    sourceCodeUrl: "https://github.com/git-kirants/SplashPaper",
    caseStudy: {
      problem: "Placeholder: What problem does SplashPaper solve? Why was it necessary to automate wallpaper updates?",
      approach: "Placeholder: Why Python and Tkinter? How was the Unsplash API integration handled?",
      solution: "Placeholder: How does the background update mechanism work across different operating systems? How is cx_Freeze used for packaging?",
      outcome: "Placeholder: What did you learn about desktop application development and API consumption?",
    },
    devLog: [
      {
        iteration: "Iteration 01",
        date: "Sep 2024",
        challenge: "Placeholder: Multi-OS support or API rate limiting.",
        fix: "Placeholder: The fix.",
      },
    ]
  },
  {
    id: "GrapesGenix",
    heading: "GrapesGenix",
    subheading: "Corporate website",
    description: "A responsive website built using Next.js for GrapesGenix, featuring a clean design and modern animations.",
    imageUrl: "/imgs/projects/grapesgenix.png",
    techStack: ["Next.js", "TailwindCSS", "Framer Motion"],
    liveDemoUrl: "https://grapesgenix.com",
    sourceCodeUrl: "https://github.com/git-kirants/grapesgenix",
    caseStudy: {
      problem: "Placeholder: What were the requirements for the GrapesGenix website? What goals did the company have for its online presence?",
      approach: "Placeholder: Why Next.js and TailwindCSS? How were the animations designed with Framer Motion?",
      solution: "Placeholder: How was the site structured for performance and SEO? How were the interactive elements implemented?",
      outcome: "Placeholder: What was the client's feedback? How has the site performed since launch?",
    },
    devLog: [
      {
        iteration: "Iteration 01",
        date: "Jan 2025",
        challenge: "Placeholder: Responsive design or performance optimization.",
        fix: "Placeholder: The approach.",
      },
    ]
  },
];
