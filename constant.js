// ==========================================================================
// PORTFOLIO CONTENT CONSTANTS (EDIT EVERYTHING HERE)
// ==========================================================================
const PORTFOLIO_DATA = {
  // ========================================================================
  // 01. SITE META & NAVIGATION
  // ========================================================================
  meta: {
    pageTitle: "Sandro Cagara — Full-Stack Software Engineer & UI/UX Designer",
    description:
      "Portfolio of Sandro Cagara, Full-Stack Software Engineer & UI/UX Designer specializing in Laravel, Vue 3, React Native, Microsoft SQL Server, and healthcare & enterprise systems.",
    brandPrefix: "SANDRO",
    brandSuffix: ".DEV",
    email: "sandrojhulianocagara@gmail.com",
    availability: "Available for freelance projects & technical consulting"
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Skills", href: "#skills" },
    { label: "Services", href: "#services" },
    { label: "Experience", href: "#experience" },
    { label: "Writing", href: "#blog" },
    { label: "Let's talk", href: "#contact", isCta: true }
  ],

  // ========================================================================
  // 02. HERO SECTION
  // ========================================================================
  hero: {
    eyebrow: "Full-Stack Engineer & UI/UX Designer · Philippines",
    headlineLine1: "Building software",
    headlineLine2Prefix: "that ",
    headlineLine2Outline: "lasts",
    headlineLine2Dot: ".",
    descriptionHtml:
      'I’m <strong>Sandro Cagara</strong> — a software engineer and UI/UX designer crafting healthcare systems, web platforms, and cross-platform mobile apps with clean architecture and thoughtful interfaces.',
    primaryAction: { label: "View selected work ↘", href: "#projects" },
    secondaryAction: { label: "Get in touch", href: "#contact" },
    portrait: {
      src: "hero-portrait.png",
      alt: "Sandro Cagara",
      arcText: "SYS.ANALYST II · FULL-STACK DEV"
    }
  },

  // ========================================================================
  // 03. MARQUEE TECH TICKER
  // ========================================================================
  marqueeItems: [
    "PHP 8 & Laravel",
    "Vue 3 & Inertia.js",
    "React Native & Expo",
    "Microsoft SQL Server",
    "TypeScript & Tailwind CSS",
    "UI/UX & Design Systems",
    "Docker & CI/CD",
    "Healthcare & Enterprise Systems"
  ],

  // ========================================================================
  // 04. SECTION 01: ABOUT
  // ========================================================================
  about: {
    number: "01 — ABOUT",
    headingLine1: "Engineering",
    headingLine2Prefix: "meets ",
    headingLine2Accent: "design",
    headingLine2Dot: ".",
    paragraphsHtml: [
      "I design and engineer end-to-end digital products — from user research, wireframes, and component systems in Figma to production backends, SQL databases, and mobile apps.",
      "With over <strong>6 years of experience</strong> building enterprise and clinical applications, I focus on systems that stay fast, maintainable, and intuitive for the people relying on them every day."
    ],
    details: [
      { label: "Location", value: "Bulacan / Metro Manila, PH" },
      { label: "Current Role", value: "System Analyst II · NCMH" },
      { label: "Focus", value: "Full-Stack Web, Mobile & UI/UX" },
      { label: "Stack", value: "Laravel · Vue 3 · React Native · SQL" },
      { label: "Status", value: "Open to select projects", isAccent: true }
    ]
  },

  // ========================================================================
  // 05. SECTION 02: PROJECTS
  // ========================================================================
  projectsSection: {
    number: "02 — SELECTED WORK",
    headingLine1: "Production",
    headingLine2Prefix: "systems",
    headingLine2Dot: ".",
    subtitle: "A selection of clinical platforms, consumer apps, and enterprise web tools shipped to real users."
  },

  projects: [
    {
      index: "01",
      title: "Hospital Emergency Link Program (HELP)",
      description:
        "Full-stack clinical information system handling emergency triage, multi-type clinical ordering, medication administration schedules, and role-based access control across hospital departments.",
      metrics: ["3 Major Releases Shipped", "RBAC & Audit Trails", "Real-Time Clinical Queues"],
      tags: ["Laravel 13", "Vue 3", "Inertia.js", "MS SQL Server", "Tailwind CSS"],
      visualLabel: "CLINICAL // HELP v3",
      colors: ["#3b1219", "#170b0e"],
      linkText: "Enterprise Deployment",
      href: "#contact",
      isPrivate: true
    },
    {
      index: "02",
      title: "Cross-Platform Clinical & Field Companion",
      description:
        "Offline-first mobile workflow app with token-based authentication, encrypted local storage, barcode/ID lookup, and background sync for field and clinical personnel.",
      metrics: ["Offline-First Sync", "iOS & Android Builds", "Sub-Second Lookup"],
      tags: ["React Native", "Expo", "TypeScript", "REST API", "Laravel"],
      visualLabel: "MOBILE // REACT NATIVE",
      colors: ["#2e141d", "#120a0d"],
      linkText: "Request Case Study",
      href: "#contact",
      isPrivate: false
    },
    {
      index: "03",
      title: "Modular Design System & Component Kit",
      description:
        "Unified UI library featuring glassmorphic cards, accessible form validation, data tables, skeleton loaders, and responsive layouts shared across multiple internal web applications.",
      metrics: ["40+ Reusable Components", "WCAG Contrast Checked", "Zero Layout Shift"],
      tags: ["Vue 3", "Tailwind CSS", "Figma", "Design Tokens", "Vite"],
      visualLabel: "UI/UX // DESIGN SYSTEM",
      colors: ["#381620", "#140b0e"],
      linkText: "View Live Demo",
      href: "#contact",
      isPrivate: false
    }
  ],

  // ========================================================================
  // 06. TESTIMONIALS & CLIENT REVIEWS
  // ========================================================================
  testimonialsSection: {
    eyebrow: "02.5 — CLIENT FEEDBACK",
    title: "Trusted by teams & founders.",
    shuffleButtonLabel: "Shuffle quote",
    featuredCards: [
      {
        tag: "CLINICAL OPS · LARAVEL + VUE",
        stars: "★★★★★",
        quote:
          "“Sandro modernized our entire intake and ordering flow without disrupting daily hospital shifts. Everything feels fast, clear, and dependable.”",
        author: "Dr. Camille Reyes",
        role: "Department Coordinator · Healthcare"
      },
      {
        tag: "PRODUCT DESIGN · FIGMA TO CODE",
        stars: "★★★★★",
        quote:
          "“Rare to find an engineer who cares just as much about spacing, states, and micro-interactions as database indexing and API security.”",
        author: "Miguel Navarro",
        role: "Product Manager · SaaS Platform"
      },
      {
        tag: "FULL-STACK DELIVERY · MOBILE + API",
        stars: "★★★★★",
        quote:
          "“Clear communication from day one, zero surprises at launch, and clean documentation our internal developers could immediately build on.”",
        author: "Bianca Cruz",
        role: "Operations Director · Enterprise"
      }
    ],
    spotlightPool: [
      {
        badge: "HEALTHCARE SYSTEM · LARAVEL + VUE",
        quote:
          "“Sandro took a messy, paper-heavy clinical workflow and turned it into a fast, intuitive system our staff actually enjoys using every shift.”",
        initials: "RM",
        name: "Dr. Rafael Mendoza",
        role: "Clinical Operations Lead · Metro Manila"
      },
      {
        badge: "UI/UX + FULL-STACK MVP",
        quote:
          "“From initial wireframes to production deployment, Sandro bridged design and engineering seamlessly. Our users needed almost zero training.”",
        initials: "AV",
        name: "Andrea Villanueva",
        role: "Co-Founder · HealthTech Startup"
      },
      {
        badge: "MOBILE & API ARCHITECTURE",
        quote:
          "“Clean API structure, rock-solid authentication, and a responsive mobile experience that launched ahead of our deadline.”",
        initials: "JC",
        name: "Jerome Castillo",
        role: "Engineering Manager · FinTech"
      },
      {
        badge: "SYSTEM MODERNIZATION",
        quote:
          "“He untangled years of legacy code without breaking daily operations, then delivered a modern dashboard our team loves.”",
        initials: "KS",
        name: "Katrina Soriano",
        role: "IT Systems Supervisor · Clinic Network"
      },
      {
        badge: "UI/UX DESIGN SYSTEM · FIGMA + FRONTEND",
        quote:
          "“Every component felt intentional and consistent across screens. Our devs had clear states, spacing, and interactions to build from day one.”",
        initials: "DL",
        name: "Denise Lim",
        role: "Product Lead · SaaS Workspace"
      },
      {
        badge: "CUSTOM WEB APP · VUE + TAILWIND",
        quote:
          "“The interface stays fast and readable even with dense operational data. Our team spots bottlenecks way faster than before.”",
        initials: "PR",
        name: "Paolo Ramos",
        role: "Operations Manager · Logistics & Dispatch"
      },
      {
        badge: "DATABASE & BACKEND · SQL + LARAVEL",
        quote:
          "“Reports that used to time out during peak hours now load in seconds. The data model is structured so new features do not break old ones.”",
        initials: "MT",
        name: "Marco Torres",
        role: "Technical Lead · Enterprise Portal"
      },
      {
        badge: "BRAND SITE & UI POLISH",
        quote:
          "“Sharp visual hierarchy, smooth transitions, and zero bloat. Visitors immediately get what we offer and how to reach us.”",
        initials: "CF",
        name: "Clarissa Flores",
        role: "Founder · Creative & Media Studio"
      },
      {
        badge: "END-TO-END DELIVERY · DESIGN TO CODE",
        quote:
          "“Instead of handing off rigid mockups that ignore edge cases, Sandro designed for real states—empty screens, errors, and mobile viewports included.”",
        initials: "JG",
        name: "Jonathan Garcia",
        role: "Head of Product · Service Marketplace"
      },
      {
        badge: "DEPLOYMENT & STABILITY · DEVOPS",
        quote:
          "“Releases stopped feeling stressful. Environments are predictable, issues get traced fast, and uptime has been rock solid.”",
        initials: "VS",
        name: "Valerie Santos",
        role: "Infrastructure Coordinator · Digital Operations"
      }
    ]
  },

  // ========================================================================
  // 07. SECTION 03: SKILLS & TOOLKIT
  // ========================================================================
  skillsSection: {
    number: "03 — CAPABILITIES",
    headingLine1: "Core stack",
    headingLine2Prefix: "& toolkit",
    headingLine2Dot: ".",
    subtitle: "Technologies and tools I rely on to architect, design, and ship reliable software."
  },

  skillGroups: [
    {
      title: "Frontend & Mobile",
      items: [
        { name: "Vue 3", badge: "V3", bg: "rgba(65,184,131,.16)", color: "#41b883" },
        { name: "Inertia.js", badge: "IN", bg: "rgba(149,83,233,.16)", color: "#b685ff" },
        { name: "React Native", badge: "RN", bg: "rgba(97,218,251,.16)", color: "#61dafb" },
        { name: "Tailwind CSS", badge: "TW", bg: "rgba(56,189,248,.16)", color: "#38bdf8" },
        { name: "JavaScript (ES6+)", badge: "JS", bg: "rgba(247,223,30,.16)", color: "#f7df1e" },
        { name: "HTML5 & CSS3", badge: "UI", bg: "rgba(255,107,120,.16)", color: "#ff8f8a" }
      ]
    },
    {
      title: "Backend & APIs",
      items: [
        { name: "PHP 8.4 / 8.5", badge: "PHP", bg: "rgba(119,123,180,.18)", color: "#9da2e0" },
        { name: "Laravel 13", badge: "LV", bg: "rgba(255,45,32,.16)", color: "#ff6b63" },
        { name: "RESTful APIs", badge: "API", bg: "rgba(255,107,120,.16)", color: "#ff8f8a" },
        { name: "RBAC & Auth", badge: "SEC", bg: "rgba(255,143,138,.16)", color: "#ff8f8a" },
        { name: "WebSockets / Reverb", badge: "WS", bg: "rgba(255,107,120,.16)", color: "#ff6b78" },
        { name: "PDF & Report Engines", badge: "PDF", bg: "rgba(217,58,76,.18)", color: "#ff8f8a" }
      ]
    },
    {
      title: "Database & DevOps",
      items: [
        { name: "MS SQL Server", badge: "SQL", bg: "rgba(204,41,39,.18)", color: "#ff7875" },
        { name: "MySQL / MariaDB", badge: "DB", bg: "rgba(0,117,143,.18)", color: "#4ec9e1" },
        { name: "Query Optimization", badge: "OPT", bg: "rgba(255,107,120,.16)", color: "#ff8f8a" },
        { name: "Docker", badge: "DK", bg: "rgba(36,150,237,.18)", color: "#4fb3ff" },
        { name: "Git & GitLab CI", badge: "GIT", bg: "rgba(252,109,38,.18)", color: "#fc8d59" },
        { name: "Linux / Windows Server", badge: "SRV", bg: "rgba(255,143,138,.16)", color: "#ff8f8a" }
      ]
    },
    {
      title: "UI/UX & Product",
      items: [
        { name: "Figma", badge: "FIG", bg: "rgba(162,89,255,.18)", color: "#c28eff" },
        { name: "Design Systems", badge: "DS", bg: "rgba(255,107,120,.16)", color: "#ff8f8a" },
        { name: "Wireframing & Flows", badge: "UX", bg: "rgba(255,143,138,.16)", color: "#ff8f8a" },
        { name: "Accessibility (WCAG)", badge: "A11Y", bg: "rgba(65,184,131,.16)", color: "#41b883" },
        { name: "Systems Analysis", badge: "SYS", bg: "rgba(255,107,120,.16)", color: "#ff6b78" },
        { name: "Technical Docs", badge: "DOC", bg: "rgba(255,143,138,.16)", color: "#ff8f8a" }
      ]
    }
  ],

  // ========================================================================
  // 08. SECTION 04: SERVICES
  // ========================================================================
  servicesSection: {
    number: "04 — SERVICES",
    headingLine1: "How I can",
    headingLine2Prefix: "help",
    headingLine2Dot: ".",
    subtitle: "Flexible engagement models for startups, clinics, and growing businesses."
  },

  services: [
    {
      scope: "01 · WEB PLATFORMS",
      title: "Full-Stack Web Applications",
      description:
        "Custom portals, dashboards, and internal operational systems engineered with Laravel, Vue 3, and relational SQL databases built for high reliability."
    },
    {
      scope: "02 · MOBILE APPS",
      title: "Cross-Platform Mobile Development",
      description:
        "iOS and Android applications built with React Native & Expo — complete with offline caching, secure API integration, and smooth native feel."
    },
    {
      scope: "03 · INTERFACE DESIGN",
      title: "UI/UX & Design Systems",
      description:
        "User flows, interactive prototypes, and reusable component libraries that make complex workflows effortless for non-technical users."
    },
    {
      scope: "04 · LEGACY RESCUE",
      title: "System Modernization & Audits",
      description:
        "Refactoring slow SQL queries, untangling legacy PHP codebases, and migrating outdated interfaces into fast, maintainable architectures."
    },
    {
      scope: "05 · API & INTEGRATIONS",
      title: "Backend Architecture & APIs",
      description:
        "Clean REST APIs, role-based access control, automated reporting pipelines, and third-party service integrations."
    },
    {
      scope: "06 · ADVISORY",
      title: "Systems Analysis & Consulting",
      description:
        "Technical scoping, database schema design, and product roadmap planning before you commit engineering budget."
    }
  ],

  // ========================================================================
  // 09. SECTION 05: EXPERIENCE
  // ========================================================================
  experienceSection: {
    number: "05 — EXPERIENCE",
    headingLine1: "Career",
    headingLine2Prefix: "timeline",
    headingLine2Dot: ".",
    subtitle: "Six years of shipping mission-critical systems and user-centered software."
  },

  experiences: [
    {
      date: "MAR 2026 — PRESENT",
      role: "System Analyst II",
      company: "National Center for Mental Health · Metro Manila",
      bullets: [
        "Lead systems analysis, clinical workflow architecture, and full-stack delivery for the Hospital Emergency Link Program (HELP).",
        "Design relational schemas on Microsoft SQL Server and service-layer RBAC authorization across multi-department clinical modules.",
        "Establish reusable Vue 3 and Tailwind CSS interface standards for rapid, consistent feature delivery."
      ]
    },
    {
      date: "APR 2021 — MAR 2026",
      role: "Software Developer",
      company: "National Center for Mental Health · Metro Manila",
      bullets: [
        "Engineered and shipped HELP v1.0 through v2.0, digitizing emergency patient intake, vital signs, and clinical ordering.",
        "Built automated PDF clinical reporting pipelines and session-hardened authentication workflows.",
        "Collaborated directly with physicians, nurses, and records staff to translate clinical requirements into intuitive screens."
      ]
    },
    {
      date: "2020 — PRESENT",
      role: "Independent Full-Stack Engineer & UI/UX Designer",
      company: "Freelance & Consulting · Remote",
      bullets: [
        "Deliver end-to-end web platforms, mobile MVPs, and brand websites for startups and service businesses.",
        "Translate Figma prototypes into responsive, accessible frontend code paired with clean Laravel backends."
      ]
    },
    {
      date: "CORE FOCUS",
      role: "Continuous Craft & Architecture",
      company: "Engineering Standards",
      bullets: [
        "Clean, self-documenting codebases with predictable state management and zero unnecessary bloat.",
        "Balancing visual polish with rock-solid data integrity and query performance."
      ]
    }
  ],

  // ========================================================================
  // 10. SECTION 06: BLOG & WRITING
  // ========================================================================
  blogSection: {
    number: "06 — WRITING",
    headingLine1: "Notes on",
    headingLine2Prefix: "engineering",
    headingLine2Dot: ".",
    subtitle: "Practical write-ups on Laravel architecture, frontend systems, and UI/UX craft.",
    tabs: [
      { id: "panel-medium", label: "Medium" },
      { id: "panel-dev", label: "DEV Community" }
    ],
    postsByTab: {
      "panel-medium": [
        {
          date: "2026 · ARCHITECTURE",
          title: "Designing Clinical Order Queues Without Race Conditions",
          excerpt:
            "How we structured cache-backed pre-finalization queues and atomic SQL transactions for high-concurrency hospital workflows.",
          meta: ["6 min read", "Laravel · SQL Server"],
          tags: ["Laravel", "MS SQL", "System Design"],
          href: "https://medium.com",
          cta: "Read on Medium ↗"
        },
        {
          date: "2026 · UI/UX ENGINEERING",
          title: "Layout-Stable Forms: Eliminating Validation Jump in Vue 3",
          excerpt:
            "Small CSS and state patterns that keep dense data-entry screens calm, predictable, and fast for keyboard-heavy users.",
          meta: ["4 min read", "Vue 3 · Tailwind"],
          tags: ["Vue 3", "UI/UX", "Accessibility"],
          href: "https://medium.com",
          cta: "Read on Medium ↗"
        },
        {
          date: "2025 · FULL-STACK",
          title: "Why Inertia.js Remains My Sweet Spot for Enterprise Apps",
          excerpt:
            "Keeping server-side routing, authorization, and validation simple while delivering a reactive SPA experience.",
          meta: ["5 min read", "Inertia · Vue 3"],
          tags: ["Inertia.js", "PHP", "Architecture"],
          href: "https://medium.com",
          cta: "Read on Medium ↗"
        }
      ],
      "panel-dev": [
        {
          date: "2026 · BACKEND",
          title: "Service-Layer RBAC Patterns in Modern Laravel",
          excerpt:
            "Moving complex department-level permission checks out of controllers and into testable, readable policy services.",
          meta: ["5 min read", "Security · PHP 8.5"],
          tags: ["Laravel", "RBAC", "Clean Code"],
          href: "https://dev.to",
          cta: "Read on DEV ↗"
        },
        {
          date: "2026 · FRONTEND",
          title: "Building Glassmorphic Surfaces That Still Pass Contrast",
          excerpt:
            "Balancing dark-mode translucency, subtle borders, and readable typography without sacrificing visual depth.",
          meta: ["3 min read", "CSS · Design Systems"],
          tags: ["CSS", "Design Tokens", "Dark UI"],
          href: "https://dev.to",
          cta: "Read on DEV ↗"
        },
        {
          date: "2025 · DATABASE",
          title: "Indexing Strategies for High-Volume Audit & Clinical Tables",
          excerpt:
            "Practical composite index design and query plan inspection on Microsoft SQL Server.",
          meta: ["7 min read", "Database · Performance"],
          tags: ["SQL Server", "Indexing", "Performance"],
          href: "https://dev.to",
          cta: "Read on DEV ↗"
        }
      ]
    },
    moreLink: { label: "Explore more articles ↗", href: "https://medium.com" }
  },

  // ========================================================================
  // 11. SECTION 07: CONTACT & FOOTER
  // ========================================================================
  contactSection: {
    number: "07 — CONTACT",
    headingLine1: "Let’s build",
    headingLine2Prefix: "something ",
    headingLine2Accent: "solid",
    headingLine2Dot: ".",
    description:
      "Have a web platform, mobile app, or system modernization project in mind? Send a quick brief and I’ll get back to you within 24 hours.",
    directEmailLabel: "Email directly ↗",
    copyEmailLabel: "Copy email",
    form: {
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      scopes: [
        "Full-Stack Web Application",
        "Cross-Platform Mobile App",
        "UI/UX Design & Design System",
        "System Modernization / Audit",
        "Technical Consulting"
      ],
      messagePlaceholder: "Tell me about your project, timeline, and goals...",
      submitLabel: "Send inquiry via Gmail ↗"
    }
  },

  footer: {
    ownerName: "Sandro Cagara",
    tagline: "Engineered with clean HTML, CSS & JS",
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Medium", href: "https://medium.com" },
      { label: "Email", href: "mailto:sandrojhulianocagara@gmail.com" }
    ]
  }
};
