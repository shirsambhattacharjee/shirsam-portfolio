export const PERSONAL_INFO = {
  name: 'Shirsam Bhattacharjee',
  headline: 'Aspiring Software Engineer | Full-Stack Developer | AI Enthusiast',
  subtitles: [
    'Aspiring Software Engineer',
    'Full-Stack Web Developer',
    'AI & Generative AI Developer',
    'Problem Solver & DSA Enthusiast',
    'Information Technology Undergraduate'
  ],
  bio: 'Aspiring Software Engineer and Full-Stack Developer passionate about building scalable web applications and AI-powered solutions. Skilled in the MERN stack, REST APIs, Google Gemini API, LangChain, and Python, with hands-on experience developing and deploying real-world projects. Focused on solving problems through clean code, innovative thinking, and continuous learning.',
  email: 'shirsamb88@gmail.com',
  altEmail: 'sb2833@it.jgec.ac.in',
  phone: '+91-8509322648',
  location: 'Jalpaiguri, West Bengal, India',
  github: 'https://github.com/shirsambhattacharjee',
  linkedin: 'https://www.linkedin.com/in/shirsam-bhattacharjee-149439334/',
  avatarUrl: '/profile-photo.png',
  fallbackAvatarUrl: '/src/assets/images/shirsam_original_photo_1791986115532.png',
  status: 'Open to Software Engineering Internships & Opportunities',
  stats: [
    { label: 'Projects Built', value: '15+' },
    { label: 'Government Schemes Covered', value: '2,000+' },
    { label: 'B.Tech IT YGPA', value: '9.14' },
    { label: 'Hackathon Participation', value: 'BAH 2026' }
  ]
};

export const PROJECTS = [
  {
    id: 'ai-code-reviewer',
    title: 'AI Code Reviewer',
    tagline: 'Automated AI Code Quality, Security, and Optimization Platform',
    description: 'A full-stack AI-powered developer tool that inspects source code, flags potential security vulnerabilities and performance bottlenecks, and provides automated, actionable fix suggestions.',
    highlights: [
      'Engineered an interactive Monaco-style code editor frontend with instant AI audit trigger and real-time diff inspections.',
      'Constructed a robust Node.js/Express REST backend connecting to the Google Gemini API with custom system prompts for code safety.',
      'Implemented clean Markdown feedback rendering, syntax highlighting, rate limiting, and zero-downtime deployment on Vercel and Render.'
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'Gemini AI', 'Tailwind CSS', 'Vite'],
    categories: ['Web Dev', 'AI Projects', 'React'],
    liveDemo: 'https://ai-code-reviewer-pied-phi.vercel.app/',
    github: 'https://github.com/shirsambhattacharjee/ai-code-reviewer',
    image: '/assets/img/portfolio/portfolio-1.jpeg',
    featured: true,
    architectureNotes: 'React + Vite Client -> Node.js / Express API -> Google Gemini API -> Structured Markdown & AST Analysis',
    date: 'July 2026 – Present'
  },
  {
    id: 'schemeaid',
    title: 'SchemeAid',
    tagline: 'AI Government Scheme Eligibility Assistant for 2,000+ Welfare Programs',
    description: 'A comprehensive civic-tech platform that aggregates 2,000+ central and state government schemes across India, evaluating citizen eligibility in seconds via an intelligent rule engine and conversational AI assistant.',
    highlights: [
      'Architected a multi-parameter filtering engine evaluating state, gender, annual income, caste category, education level, and family size.',
      'Structured a high-throughput MongoDB database storing 2,000+ schemes with benefit details, eligibility criteria, and direct application portals.',
      'Integrated Firebase Authentication, route protection, bookmarking functionality, and an interactive Gemini AI conversational assistant.'
    ],
    techStack: ['React', 'Node.js', 'MongoDB', 'Firebase', 'Gemini AI', 'Express.js'],
    categories: ['Web Dev', 'AI Projects', 'React'],
    liveDemo: 'https://schemeaid.vercel.app/',
    github: 'https://github.com/shirsambhattacharjee/schemeaid',
    image: '/assets/img/portfolio/portfolio-2.jpg',
    featured: true,
    architectureNotes: 'React Frontend + Firebase Auth -> Express REST API -> MongoDB Atlas (2,000+ records) + Gemini Multilingual Civic Assistant',
    date: 'September 2026 – Present'
  },
  {
    id: 'facerec-system',
    title: 'FaceRec System',
    tagline: 'Real-Time Biometric Face Recognition & Attendance Tracking',
    description: 'A computer vision application that identifies registered faces from camera input and streamlines attendance tracking. Built with Python-based facial recognition tools and an interactive dashboard for reviewing recognition results and attendance records.',
    highlights: [
      'Implemented facial recognition using Python, OpenCV, and facial encodings to match detected faces against registered identities.',
      'Built a Streamlit dashboard with camera-based recognition, visual face annotations, and attendance information.',
      'Added attendance record management, duplicate-entry prevention, and downloadable CSV reports.'
    ],
    techStack: ['Python', 'Streamlit', 'OpenCV', 'Face Recognition', 'NumPy'],
    categories: ['AI Projects', 'Learning'],
    liveDemo: 'https://facerecsystem-enjgdx6rm48cepbaat7ozn.streamlit.app/',
    github: 'https://github.com/shirsambhattacharjee/facerec_system',
    image: '/assets/img/portfolio/portfolio-7.png',
    featured: false,
    architectureNotes: 'Camera Input -> OpenCV Processing -> Face Detection and Encoding -> Identity Matching -> Streamlit Dashboard',
    date: '2026'
  },
  {
    id: 'chatnova-ai',
    title: 'ChatNova AI',
    tagline: 'Full-Stack Generative AI Conversational Assistant',
    description: 'A production-grade conversational AI assistant featuring streaming responses, persistent conversation threads, model configuration controls, and beautiful markdown code rendering.',
    highlights: [
      'Designed a sleek dark-mode user interface with responsive chat bubbles, message copy controls, and smooth auto-scrolling.',
      'Created an Express.js and MongoDB backend orchestrating session states, context window compression, and user message persistence.',
      'Implemented robust token stream handling, system instructions injection, and comprehensive error fallback modes.'
    ],
    techStack: ['Generative AI', 'Express.js', 'MongoDB', 'React', 'Node.js'],
    categories: ['Web Dev', 'AI Projects'],
    liveDemo: 'https://chatnova-ai-frontend.vercel.app/',
    github: 'https://github.com/shirsambhattacharjee/ChatNova-AI',
    image: '/assets/img/portfolio/portfolio-4.png',
    featured: true,
    architectureNotes: 'React Client (EventSource / Fetch Stream) -> Node.js Express Gateway -> MongoDB Session Store + LLM Reasoning Provider',
    date: '2026'
  },
  {
    id: 'lifepilot-ai',
    title: 'LifePilot AI',
    tagline: 'Bring Your Goals, Tasks, and Daily Plans Together.',
    description: 'An AI-powered daily cognitive operating system combining priority quadrant planning, adaptive scheduling recommendations, habit streak trackers, and distraction minimizers.',
    highlights: [
      'Crafted an adaptive scheduling algorithm that ingests task urgency and cognitive load to organize optimal daily focus blocks.',
      'Built interactive productivity dashboard metrics, sprint countdown timers, and weekly achievement analytics.',
      'Designed a clean, glassmorphism-inspired aesthetic with responsive mobile-first gestures and micro-interactions.'
    ],
    techStack: ['AI', 'React', 'Productivity', 'Web App', 'Tailwind CSS'],
    categories: ['Web Dev', 'AI Projects', 'React'],
    liveDemo: 'https://lifepilotai-shirsam.lovable.app/',
    github: 'https://github.com/shirsambhattacharjee/kinetic-intel-core',
    image: '/assets/img/portfolio/portfolio-9.png',
    featured: false,
    architectureNotes: 'React Interface -> Productivity and Task Workflows -> Planning Dashboard and Progress Tracking',
    date: '2026'
  },
  {
    id: 'nexus-studygpt-pro',
    title: 'Nexus StudyGPT Pro',
    tagline: 'Turn Study Material into Understanding.',
    description: 'An AI-powered study companion that helps learners work with academic PDFs, explore concepts through questions, and turn study material into summaries and practice activities. It combines document processing and language-model capabilities in an interactive Streamlit application.',
    highlights: [
      'Implemented a LangChain RAG pipeline for uploading multi-page academic PDFs with vector indexing and chunking.',
      'Connected Groq inference acceleration to produce flashcards, quiz question banks, and chapter summaries in sub-second responses.',
      'Constructed a clean Streamlit interface with interactive quiz modes, study history, and conceptual question answering.'
    ],
    techStack: ['Python', 'Streamlit', 'LangChain', 'Groq LPU', 'RAG'],
    categories: ['AI Projects', 'Learning'],
    liveDemo: 'https://nexus-studygpt-pro-kygtoc6ctpb8cs5dbayltv.streamlit.app/',
    github: 'https://github.com/shirsambhattacharjee/nexus-studygpt-pro',
    image: '/assets/img/portfolio/portfolio-5.png',
    featured: false,
    architectureNotes: 'Streamlit App -> PDF Processing and Chunking -> Retrieval Pipeline -> LangChain -> Groq LLM',
    date: '2026'
  },
  {
    id: 'icoder',
    title: 'iCoder – Heaven for Programmers',
    tagline: 'Modern Tech Tutorial Portal & Developer Documentation Hub',
    description: 'A comprehensive developer resource and tech blog platform delivering structured tutorials, programming cheat-sheets, and curated engineering articles.',
    highlights: [
      'Architected a clean, accessible layout with categorized navigation for Web Dev, Python, Algorithms, and Cloud computing.',
      'Integrated interactive code blocks, dark/light reading modes, search indexing, and a developer newsletter capture flow.',
      'Showcases fundamental mastery of responsive web design, layout fluidity, modular CSS architecture, and semantic web standards.'
    ],
    techStack: ['HTML', 'CSS', 'Bootstrap'],
    categories: ['Web Dev', 'React', 'Learning'],
    liveDemo: 'https://shirsambhattacharjee.github.io/iCoderBootstrap/',
    github: 'https://github.com/shirsambhattacharjee/iCoderBootstrap',
    image: '/assets/img/portfolio/portfolio-10.png',
    featured: false,
    architectureNotes: 'Component-Driven Frontend Architecture -> Responsive Grid System -> Fast GitHub Pages CDN Deployment',
    date: '2025'
  }
];

export const SKILL_CATEGORIES =
  [
    {
      title: 'Programming Languages',
      description: 'Languages for web development, application logic, problem-solving, and scripting.',
      skills: [
        { name: 'JavaScript (ES6+)', level: 'Proficient', tags: ['DOM', 'Async/Await', 'ES Modules'] },
        { name: 'Python', level: 'Proficient', tags: ['Scripting', 'Streamlit', 'OpenCV'] },
        { name: 'C++', level: 'Working Knowledge', tags: ['Data Structures', 'OOP', 'STL'] },
        { name: 'C', level: 'Working Knowledge', tags: ['Pointers', 'Functions', 'Memory Basics'] }
      ]
    },
    {
      title: 'Frontend Development',
      description: 'Building responsive web interfaces with modern JavaScript, reusable components, and clean layouts.',
      skills: [
        { name: 'React.js', level: 'Proficient', tags: ['Components', 'Hooks', 'State Management'] },
        { name: 'HTML5 & CSS3', level: 'Proficient', tags: ['Semantic HTML', 'Flexbox', 'CSS Grid'] },
        { name: 'Bootstrap', level: 'Proficient', tags: ['Responsive Layouts', 'UI Components'] },
        { name: 'Tailwind CSS', level: 'Working Knowledge', tags: ['Utility Classes', 'Responsive Design'] },
        { name: 'Vite', level: 'Working Knowledge', tags: ['Development Server', 'Build Tool'] }
      ]
    },
    {
      title: 'Backend & Databases',
      description: 'Developing server-side applications, API endpoints, authentication flows, and database integrations.',
      skills: [
        { name: 'Node.js', level: 'Proficient', tags: ['Server-Side JavaScript', 'Async Operations'] },
        { name: 'Express.js', level: 'Proficient', tags: ['Routing', 'Middleware', 'REST APIs'] },
        { name: 'REST APIs', level: 'Proficient', tags: ['HTTP Methods', 'JSON', 'CRUD'] },
        { name: 'MongoDB', level: 'Proficient', tags: ['Collections', 'CRUD Operations', 'Atlas'] },
        { name: 'Firebase', level: 'Working Knowledge', tags: ['Authentication', 'Protected Routes'] }
      ]
    },
    {
      title: 'AI & Generative AI',
      description: 'Integrating language models and AI libraries into practical web applications and learning tools.',
      skills: [
        { name: 'Google Gemini API', level: 'Proficient', tags: ['API Integration', 'Prompt Design', 'AI Responses'] },
        { name: 'LangChain', level: 'Working Knowledge', tags: ['Document Processing', 'Retrieval', 'RAG'] },
        { name: 'Groq API', level: 'Working Knowledge', tags: ['LLM Inference', 'Model Integration'] },
        { name: 'Generative AI', level: 'Proficient', tags: ['LLM Applications', 'Prompt Engineering'] },
        { name: 'Computer Vision', level: 'Working Knowledge', tags: ['OpenCV', 'Face Recognition'] },
        { name: 'Streamlit', level: 'Proficient', tags: ['Interactive Apps', 'Data Presentation'] }
      ]
    },
    {
      title: 'Developer Tools & Deployment',
      description: 'Using development tools, version control, API testing, and deployment platforms to build and publish projects.',
      skills: [
        { name: 'Git & GitHub', level: 'Proficient', tags: ['Version Control', 'Repositories', 'Branching'] },
        { name: 'VS Code', level: 'Proficient', tags: ['Code Editing', 'Extensions', 'Debugging'] },
        { name: 'Vercel', level: 'Proficient', tags: ['Frontend Deployment', 'Environment Variables'] },
        { name: 'Render', level: 'Working Knowledge', tags: ['Backend Deployment', 'Environment Configuration'] },
        { name: 'Postman', level: 'Working Knowledge', tags: ['API Requests', 'Endpoint Testing'] }
      ]
    }
  ]


export const EDUCATION_DATA = [
  {
    institution: 'Jalpaiguri Government Engineering College',
    location: 'Jalpaiguri, West Bengal, India',
    degree: 'Bachelor of Technology (B.Tech) – Information Technology',
    period: '2024 – 2028',
    score: '9.14',
    scoreType: 'YGPA',
    highlights: [
      'Building a strong foundation in programming, problem-solving, and core computer science concepts.',
      'Developing full-stack web applications and AI-powered solutions using modern technologies and APIs.',
      'Applying technical knowledge to real-world projects through hands-on software development.'
    ]
  },
  {
    institution: 'Bairatiguri High School',
    location: 'Dhupguri, West Bengal, India',
    degree: 'Higher Secondary (WBCHSE) & Secondary (WBBSE)',
    period: '2022 – 2024',
    score: '84.4% (12th) | 90.7% (10th)',
    scoreType: 'Board Examinations',
    highlights: [
      'Completed Higher Secondary education with a Science background.',
      'Achieved distinction grades with 90.7% in 10th standard and 84.4% in 12th standard.'
    ]
  }
];

export const EXPERIENCE_DATA = [
  {
    title: 'Tata Group Data Analytics Job Simulation',
    organization: 'Tata iQ × Forage',
    period: 'June 2026',
    type: 'Simulation',
    badgeText: 'Enterprise Analytics',
    bullets: [
      'Completed an intensive job simulation focused on AI-powered data analytics and strategic development for Tata iQ’s Financial Services team.',
      'Conducted exploratory data analysis (EDA) leveraging Generative AI tools to evaluate data quality, diagnose risk indicators, and structure predictive modeling insights.',
      'Architected an AI-driven customer collections strategy utilizing agentic AI and workflow automation, adhering to ethical AI principles, data governance, and regulatory compliance.'
    ]
  },
  {
    title: '5-Day AI Agents Intensive Course with Google',
    organization: 'Kaggle × Google',
    period: 'December 2025',
    type: 'Certification',
    badgeText: 'Google AI / Kaggle',
    bullets: [
      'Completed an intensive hands-on certification program focused on building production AI agents utilizing Google technologies.',
      'Engineered LLM-powered autonomous workflows, structured tool integration, function calling architectures, and multi-agent systems.',
      'Delivered functional agent prototypes applying cutting-edge prompt engineering and real-world API connectivity.'
    ]
  },
  {
    title: 'Bharatiya Antariksh Hackathon 2026',
    organization: 'ISRO × Hack2Skill',
    period: 'August 2026',
    type: 'Hackathon',
    badgeText: 'National Hackathon',
    bullets: [
      'Participated in a national-level space-tech hackathon focused on addressing an ISRO-provided problem statement.',
      'Researched the problem domain, developed a proposed technical solution, and presented the approach through a project presentation.'
    ]
  }
];
