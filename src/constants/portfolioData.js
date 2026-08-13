export const PERSONAL_INFO = {
  name: "Vishal Kumar",
  title: "Full Stack Developer | MERN Stack Engineer",
  email: "vishumark45@gmail.com",
  phone: "+91 8307317699",
  location: "Kanganpur, Sirsa, Haryana, India",
  summary: "Full Stack Developer with hands-on experience building scalable web applications using the MERN stack (MongoDB, Express.js, Node.js, React). Experienced in designing RESTful APIs, backend architecture, and AI-integrated applications. Contributed to enterprise healthcare imaging solutions using OHIF Viewer and Orthanc PACS while delivering production-ready frontend and backend features.",
  typingRoles: [
    "Full Stack Developer",
    "React Specialist",
    "MERN Stack Engineer",
    "Node.js Backend Developer",
    "AI Integrated Web Applications"
  ],
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    email: "mailto:vishumark45@gmail.com",
    phone: "tel:8307317699"
  }
};

export const STATS = [
  { label: "Years Experience", value: 3, suffix: "+" },
  { label: "Projects Completed", value: 20, suffix: "+" },
  { label: "Production Apps", value: 5, suffix: "+" },
  { label: "Responsive UI", value: 100, suffix: "%" }
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend Development",
    skills: [
      { name: "React.js", level: 95, icon: "SiReact", color: "#61DAFB", description: "Hooks, Context API, Performance Optimization, Custom Hooks" },
      { name: "TypeScript", level: 90, icon: "SiTypescript", color: "#3178C6", description: "Strict Typing, Interfaces, Generics, Async Types" },
      { name: "JavaScript (ES6+)", level: 95, icon: "SiJavascript", color: "#F7DF1E", description: "Async/Await, Closures, DOM Manipulation, Modules" },
      { name: "HTML5", level: 95, icon: "SiHtml5", color: "#E34F26", description: "Semantic HTML, Accessibility (ARIA), SEO Best Practices" },
      { name: "CSS3 / TailwindCSS", level: 92, icon: "SiTailwindcss", color: "#06B6D4", description: "Flexbox, Grid, Custom CSS Variables, Glassmorphism, Animations" },
      { name: "Redux / Toolkit", level: 88, icon: "SiRedux", color: "#764ABC", description: "Global State Management, Async Thunks, Slices" }
    ]
  },
  {
    id: "backend",
    title: "Backend Development",
    skills: [
      { name: "Node.js", level: 92, icon: "SiNodedotjs", color: "#339933", description: "Event Loop, Streams, File System, Microservices" },
      { name: "Express.js", level: 90, icon: "SiExpress", color: "#FFFFFF", description: "Middleware, Routing, Error Handling, Controller Architecture" },
      { name: "NestJS", level: 82, icon: "SiNestjs", color: "#E0234E", description: "Modular Architecture, Dependency Injection, Decorators" },
      { name: "RESTful APIs", level: 95, icon: "Server", color: "#3B82F6", description: "API Design, Endpoint Security, CORS, Rate Limiting" },
      { name: "Authentication", level: 90, icon: "ShieldCheck", color: "#10B981", description: "JWT, OAuth 2.0, Bcrypt, Role-Based Access Control (RBAC)" }
    ]
  },
  {
    id: "database",
    title: "Databases & Storage",
    skills: [
      { name: "MongoDB", level: 90, icon: "SiMongodb", color: "#47A248", description: "Aggregation Pipelines, Mongoose ODM, Indexing, Schema Design" },
      { name: "MySQL", level: 85, icon: "SiMysql", color: "#4479A1", description: "Relational Queries, Joins, Triggers, Normalization" },
      { name: "PostgreSQL", level: 82, icon: "SiPostgresql", color: "#4169E1", description: "ACID Transactions, Complex Queries, Subqueries" }
    ]
  },
  {
    id: "tools",
    title: "Cloud, Medical Imaging & Tools",
    skills: [
      { name: "OHIF Viewer", level: 92, icon: "Activity", color: "#06B6D4", description: "Medical DICOM Image Viewer, Multi-viewport layout, Annotations" },
      { name: "Orthanc PACS", level: 90, icon: "Database", color: "#8B5CF6", description: "RESTful DICOM Server, DICOMweb, Store & Retrieve Instances" },
      { name: "Git & GitHub", level: 95, icon: "SiGit", color: "#F05032", description: "Branching Strategies, Pull Requests, Code Reviews, Versioning" },
      { name: "Docker", level: 80, icon: "SiDocker", color: "#2496ED", description: "Containerization, Dockerfile, Docker Compose Services" },
      { name: "Postman", level: 90, icon: "SiPostman", color: "#FF6C37", description: "API Testing, Automated Collections, Environment Variables" },
      { name: "VS Code", level: 95, icon: "Code", color: "#007ACC", description: "Advanced Extensions, Debugging, Custom Snippets" },
      { name: "AWS (Basic)", level: 75, icon: "SiAmazonaws", color: "#FF9900", description: "S3 Buckets, EC2 Instances, Basic Cloud Deployment" }
    ]
  }
];

export const EXPERIENCES = [
  {
    role: "Software Development Engineer",
    company: "Reeva Sustainability LLP",
    period: "Jan 2026 – Present",
    isCurrent: true,
    highlights: [
      "Developed scalable full-stack applications using React and Node.js with strict performance SLAs.",
      "Built modular, reusable UI component libraries with TailwindCSS and Framer Motion.",
      "Delivered end-to-end product features from technical architecture to production deployment.",
      "Collaborated across cross-functional engineering teams to drive agile sprint deliverables."
    ],
    tech: ["React", "Node.js", "TypeScript", "TailwindCSS", "REST APIs"]
  },
  {
    role: "Software Development Engineer",
    company: "Panacea Infosec Pvt. Ltd.",
    period: "Jan 2025 – Dec 2025",
    isFeaturedHighlight: true,
    highlightBadge: "Enterprise Healthcare Project",
    highlights: [
      "Engineered an enterprise DICOM medical imaging web platform serving clinical radiology workflows.",
      "Integrated OHIF Viewer and Orthanc PACS server using DICOMweb RESTful protocols.",
      "Implemented high-performance viewport configurations, series loading optimizations, and image manipulation tools.",
      "Optimized React client bundle size and network payload delivery for instant DICOM study retrieval.",
      "Built robust Node.js backend services and authenticated REST endpoints for patient study management."
    ],
    tech: ["OHIF Viewer", "Orthanc PACS", "React", "DICOM", "Node.js", "REST APIs", "Performance Tuning"]
  },
  {
    role: "Full Stack Developer",
    company: "Reeva Sustainability LLP",
    period: "Mar 2024 – Jun 2024",
    highlights: [
      "Designed and delivered modern, mobile-responsive user interfaces with pixel-perfect precision.",
      "Architected secure backend REST APIs and database models for client dashboard applications.",
      "Enhanced user experience with interactive data visualizations and smooth page transitions."
    ],
    tech: ["React", "Express.js", "MongoDB", "CSS3", "JavaScript"]
  },
  {
    role: "Backend Developer",
    company: "Kalgidhar Society",
    period: "Jul 2023 – Jan 2024",
    highlights: [
      "Constructed secure RESTful APIs with JWT authentication and granular permission middleware.",
      "Optimized MongoDB database queries and indexing strategies, cutting response latency by 35%.",
      "Implemented server-side validation, error logging, and security header best practices."
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT"]
  }
];

export const PROJECTS = [
  {
    id: "ohif-medical-imaging",
    title: "OHIF Medical Imaging Platform",
    subtitle: "Enterprise Healthcare DICOM Solution",
    category: "Healthcare / Enterprise",
    imagePlaceholder: "medical-imaging",
    featured: true,
    badge: "Enterprise Project",
    description: "An enterprise-grade DICOM medical imaging viewer integrated with Orthanc PACS server. Supports multi-viewport series rendering, window leveling, measurement tools, and rapid study loading.",
    features: [
      "DICOMweb REST API integration with Orthanc PACS server",
      "Configurable multi-viewport grid layout (1x1, 2x2, 1x2)",
      "High-speed DICOM image frame caching and series streaming",
      "Measurement tools: Length, Ellipse, Angle, and Annotations",
      "Optimized memory usage for multi-gigabyte radiology studies"
    ],
    tech: ["OHIF Viewer", "Orthanc PACS", "React", "DICOM", "Node.js", "REST APIs"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: "lms-ai-platform",
    title: "LMS Platform with AI Mock Tests",
    subtitle: "Next-Gen EdTech Learning Engine",
    category: "AI & Full Stack",
    imagePlaceholder: "lms-ai",
    featured: true,
    badge: "AI Powered",
    description: "Full-stack Learning Management System featuring automated AI mock test generation, interactive video courses, automated grading, payment gateway, and role-based dashboards.",
    features: [
      "AI-driven dynamic mock test creation based on course topics",
      "Secure student & instructor roles with dedicated analytics",
      "Stripe payment gateway integration for course subscriptions",
      "Automated quiz evaluation with instantaneous score breakdown",
      "Interactive video progress tracker and certificate generator"
    ],
    tech: ["React", "Node.js", "MongoDB", "Express", "OpenAI API", "TailwindCSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: "mern-ecommerce",
    title: "MERN E-Commerce Storefront",
    subtitle: "Scalable Online Shopping Solution",
    category: "Full Stack",
    imagePlaceholder: "ecommerce",
    featured: true,
    badge: "Production Ready",
    description: "Modern, high-converting e-commerce web app built on the MERN stack with persistent shopping cart, product filter controls, checkout workflow, and administrative analytics.",
    features: [
      "Instant multi-criteria product search, sorting, and filtering",
      "Redux Toolkit state management for seamless cart & wishlist",
      "Order status tracking lifecycle (Pending, Processing, Shipped)",
      "Admin portal for product catalog, stock, and revenue metrics",
      "Responsive glassmorphism UI with smooth animations"
    ],
    tech: ["React", "Node.js", "MongoDB", "Express", "Redux Toolkit", "TailwindCSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: "realtime-workspace-chat",
    title: "Real-Time Workspace Chat",
    subtitle: "Instant Communication Platform",
    category: "Realtime",
    imagePlaceholder: "chat-app",
    featured: true,
    badge: "WebSockets",
    description: "High-throughput real-time messaging application with live online user status, channel chat rooms, direct messaging, typing indicators, and toast notification alerts.",
    features: [
      "Low-latency bi-directional messaging powered by WebSockets",
      "Live user online/offline status indicators and channel rooms",
      "Interactive typing indicators and unread message counters",
      "File attachment preview and rich code block rendering",
      "Dark glassmorphism theme with customizable notification sounds"
    ],
    tech: ["React", "Node.js", "WebSocket", "Express", "TailwindCSS", "Framer Motion"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  }
];

export const EDUCATION = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    specialization: "Specialization in Data Science",
    institution: "Akal University",
    period: "2021 – 2024",
    highlights: [
      "Focused on Core Computer Science principles, Data Structures, Algorithms, Data Science, and Web Technologies.",
      "Graduated with distinction and completed multiple full-stack software development projects."
    ]
  }
];

export const CERTIFICATIONS = [
  {
    title: "Full Stack Web Development (MERN)",
    issuer: "Industry Certified Program",
    date: "2024",
    description: "Comprehensive certification covering React 19, Node.js microservices, MongoDB aggregation, REST architecture, and Cloud deployment."
  },
  {
    title: "Enterprise Web Performance & Security",
    issuer: "Advanced Software Engineering",
    date: "2025",
    description: "Specialized training in application profiling, client-side bundle reduction, API rate limiting, JWT security, and DICOM web streaming."
  }
];
