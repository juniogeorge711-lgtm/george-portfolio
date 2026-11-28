/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION — GEORGE JUNIOR
 * ============================================================================
 * Edit any text, links, projects, skills, certificates, blog posts, or
 * testimonials in this single file. The layout and components update
 * automatically without touching any UI code.
 *
 * PLACEHOLDERS TO REPLACE BEFORE DEPLOYING:
 * - [GITHUB_URL], [INSTAGRAM_URL], [LINKEDIN_URL], [X_URL]
 * - [MY_PHONE_NUMBER_WITH_COUNTRY_CODE] (digits only for WhatsApp, e.g. 2348012345678)
 * - [EMAIL], [PHONE], [LOCATION]
 * - [FORMSPREE_ENDPOINT] (or EmailJS keys in ContactSection)
 * - [SCHOOL/UNIVERSITY], [COURSE], [YEARS], [COMPANY_NAME], [DATES]
 * - [GITHUB_REPO_URL], [LIVE_URL] inside each project
 * - Replace /public/assets/George-Junior-CV.pdf with your real resume PDF
 * ============================================================================
 */

export type ProjectCategory = 'All' | 'Frontend' | 'Full-Stack' | 'Web App' | 'Design';

export type CertificationCategory =
  | 'All'
  | 'Professional'
  | 'Online Courses'
  | 'Technical Training'
  | 'Awards';

export interface SkillItem {
  id: string;
  name: string;
  level: number; // 0 to 100
  icon: string; // Icon identifier mapped in SkillsSection
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  image?: string; // Path to screenshot (optional; falls back to custom SVG mockup)
  fallbackVisual: 'weather' | 'student' | 'restaurant' | 'ucl' | 'trading' | 'ecommerce';
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: 'code' | 'layout' | 'palette' | 'smartphone' | 'gauge';
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  years: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  dates: string;
  location: string;
  achievements: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificationCategory, 'All'>;
  credentialId: string;
  image?: string; // Optional path to certificate scan/image; renders crisp fallback certificate card if omitted
  summary: string;
}

export interface BlogPost {
  id: string;
  title: string;
  topic: string;
  date: string;
  readTime: string;
  excerpt: string;
  visualTheme: 'frontend' | 'journey' | 'casestudy';
  image?: string;
  content: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  initials: string;
  image?: string;
}

// ----------------------------------------------------------------------------
// 1. PERSONAL INFO & SOCIALS
// ----------------------------------------------------------------------------
export const PERSONAL_INFO = {
  name: 'George Junior',
  initials: 'GJ',
  greeting: "Hello, I'm",
  roles: ['Frontend Developer', 'UI Designer', 'Problem Solver'],
  intro:
    "I'm a frontend developer who designs and builds modern, responsive, user-focused websites and web apps, always exploring new ideas and skills.",
  cvUrl: '/assets/George-Junior-CV.pdf',
  portraitImage: '/src/assets/images/hero_george_portrait_1795854123057.jpg',
  email: '[EMAIL]',
  phone: '[PHONE]',
  location: '[LOCATION]',
  // For WhatsApp link: replace with country code + number without '+' or spaces (e.g. '447700900123')
  whatsappNumber: '[MY_PHONE_NUMBER_WITH_COUNTRY_CODE]',
  whatsappPrefill:
    "Hi George! I came across your portfolio and would love to discuss a web project with you.",
  // Formspree endpoint URL (e.g. 'https://formspree.io/f/yourFormId')
  formspreeEndpoint: '[FORMSPREE_ENDPOINT]',
  socials: [
    { name: 'GitHub', url: '[GITHUB_URL]', handle: '@georgejunior' },
    { name: 'Instagram', url: '[INSTAGRAM_URL]', handle: '@georgejunior' },
    { name: 'LinkedIn', url: '[LINKEDIN_URL]', handle: 'in/georgejunior' },
    { name: 'X', url: '[X_URL]', handle: '@georgejunior' },
  ],
};

// ----------------------------------------------------------------------------
// 2. ABOUT ME & ANIMATED STATS
// ----------------------------------------------------------------------------
export const ABOUT_DATA = {
  headline: 'Crafting clean interfaces where visual clarity meets dependable code.',
  story: [
    "My journey into web development began with curiosity about how layouts, typography, and micro-interactions shape how people trust and use digital products. Over time, that curiosity grew into a disciplined craft spanning semantic HTML5, modern CSS architecture, JavaScript, and React.",
    "I focus on building responsive websites and web applications that feel effortless on every screen size—fast to load, intuitive to navigate, and accessible to everyone. Alongside frontend engineering, I sharpen my backend fundamentals with Python, PHP, and MySQL so I can collaborate seamlessly across the full stack.",
    "Today, my goal is to partner with forward-thinking teams and clients to ship thoughtful digital experiences while continually mastering performance optimization, design systems, and modern web standards.",
  ],
  quickFacts: [
    { label: 'Location', value: '[LOCATION]' },
    { label: 'Experience Level', value: 'Junior / Mid-Level Frontend' },
    { label: 'Availability', value: 'Open for Freelance & Roles' },
    { label: 'Primary Focus', value: 'React, UI Design & Web Apps' },
  ],
  stats: [
    { label: 'Projects Completed', value: 18, suffix: '+' },
    { label: 'Technologies Learned', value: 12, suffix: '+' },
    { label: 'Years Learning & Building', value: 3, suffix: '+' },
    { label: 'Client Satisfaction', value: 100, suffix: '%' },
  ],
};

// ----------------------------------------------------------------------------
// 3. SKILLS (TECHNICAL & PROFESSIONAL)
// ----------------------------------------------------------------------------
export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    level: 95,
    icon: 'code',
    detail: 'Semantic markup, SEO structure & WCAG accessibility',
  },
  {
    id: 'css3',
    name: 'CSS3',
    level: 92,
    icon: 'palette',
    detail: 'Flexbox, Grid, custom properties & responsive animations',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 88,
    icon: 'zap',
    detail: 'ES6+, async APIs, DOM architecture & state logic',
  },
  {
    id: 'react',
    name: 'React.js',
    level: 86,
    icon: 'atom',
    detail: 'Component systems, custom hooks & interactive UIs',
  },
  {
    id: 'responsive',
    name: 'Responsive Web Design',
    level: 94,
    icon: 'smartphone',
    detail: 'Mobile-first fluid grids across phones, tablets & desktops',
  },
  {
    id: 'git',
    name: 'Git and GitHub',
    level: 85,
    icon: 'git',
    detail: 'Branching workflows, pull requests & clean commit history',
  },
  {
    id: 'python',
    name: 'Python',
    level: 78,
    icon: 'terminal',
    detail: 'Scripting, data handling & backend logic foundations',
  },
  {
    id: 'php',
    name: 'PHP',
    level: 75,
    icon: 'server',
    detail: 'Server-rendered pages, form handlers & CRUD backends',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    level: 80,
    icon: 'database',
    detail: 'Relational schema design, joins & structured queries',
  },
];

export const PROFESSIONAL_SKILLS: SkillItem[] = [
  {
    id: 'communication',
    name: 'Communication',
    level: 92,
    icon: 'message',
    detail: 'Translating technical decisions clearly for clients and teams',
  },
  {
    id: 'teamwork',
    name: 'Teamwork',
    level: 90,
    icon: 'users',
    detail: 'Collaborative code reviews, shared design handoffs & sprint goals',
  },
  {
    id: 'problem-solving',
    name: 'Problem-solving',
    level: 91,
    icon: 'puzzle',
    detail: 'Debugging complex UI states and shipping pragmatic solutions',
  },
  {
    id: 'time-management',
    name: 'Time management',
    level: 88,
    icon: 'clock',
    detail: 'Breaking milestones into reliable, on-schedule deliveries',
  },
  {
    id: 'creativity',
    name: 'Creativity',
    level: 89,
    icon: 'sparkles',
    detail: 'Designing memorable layouts and purposeful micro-interactions',
  },
  {
    id: 'critical-thinking',
    name: 'Critical thinking',
    level: 87,
    icon: 'compass',
    detail: 'Evaluating trade-offs in UX clarity, speed, and maintainability',
  },
];

// ----------------------------------------------------------------------------
// 4. PROJECTS (6 FEATURED WORKS)
// ----------------------------------------------------------------------------
export const PROJECTS: ProjectItem[] = [
  {
    id: 'restaurant-website',
    title: 'Restaurant Website',
    category: 'Design',
    year: '2026',
    role: 'UI Design & Frontend Development',
    image: '/src/assets/images/project_restaurant_1795854121870.jpg',
    fallbackVisual: 'restaurant',
    shortDescription:
      'An atmospheric fine-dining web experience with interactive course filtering, dietary labels, and instant table booking.',
    fullDescription:
      'Designed and built for a contemporary dining venue seeking higher direct table reservations. The interface pairs warm editorial photography with crisp menu categorization, real-time slot selection, and mobile-friendly touch ergonomics.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    features: [
      'Filterable seasonal menu with allergen and dietary clarity',
      'Interactive table reservation flow with date, party size, and time validation',
      'Lazy-loaded culinary gallery optimized for mobile data speeds',
      'Accessible keyboard navigation and high-contrast typography',
    ],
    githubUrl: '[GITHUB_REPO_URL]',
    liveUrl: '[LIVE_URL]',
  },
  {
    id: 'ucl-zone',
    title: 'Champions League Website (UCL Zone)',
    category: 'Frontend',
    year: '2026',
    role: 'Frontend Engineer',
    image: '/src/assets/images/project_ucl_zone_1795854122678.jpg',
    fallbackVisual: 'ucl',
    shortDescription:
      'A high-energy European football match center featuring live fixture schedules, group standings, and tactical team stats.',
    fullDescription:
      'UCL Zone brings Champions League matchdays into a fast, dark-themed sports portal. Supporters can switch between matchweeks, inspect head-to-head club metrics, and explore knockout brackets without page reloads.',
    technologies: ['React.js', 'JavaScript', 'CSS3', 'REST API'],
    features: [
      'Dynamic matchweek fixture ticker and scoreline breakdown',
      'Interactive league table sorting by points, goal difference, and form',
      'Club profile cards with top scorers and tactical formation views',
      'Responsive grid architecture tailored for matchday mobile browsing',
    ],
    githubUrl: '[GITHUB_REPO_URL]',
    liveUrl: '[LIVE_URL]',
  },
  {
    id: 'edge-journal',
    title: 'Personal Trading Journal (EdgeJournal)',
    category: 'Web App',
    year: '2026',
    role: 'Product Design & Full Frontend',
    image: '/src/assets/images/project_edgejournal_1795854123621.jpg',
    fallbackVisual: 'trading',
    shortDescription:
      'A disciplined performance analytics journal for traders to log setups, track win rates, and visualize equity growth.',
    fullDescription:
      'EdgeJournal helps discretionary and systematic traders turn raw trade logs into actionable feedback. It calculates expectancy, risk-to-reward ratios, and emotional discipline tags inside a distraction-free workspace.',
    technologies: ['React.js', 'JavaScript', 'CSS3', 'LocalStorage'],
    features: [
      'Automated win-rate, profit factor, and average R-multiple calculations',
      'Interactive equity curve chart with setup and session filters',
      'Structured trade entry modal with pre-trade checklist and post-trade notes',
      'CSV export and persistent browser storage for instant offline logging',
    ],
    githubUrl: '[GITHUB_REPO_URL]',
    liveUrl: '[LIVE_URL]',
  },
  {
    id: 'ecommerce-website',
    title: 'E-commerce Website',
    category: 'Full-Stack',
    year: '2025',
    role: 'Full-Stack Web Developer',
    image: '/src/assets/images/project_ecommerce_1795854123520.jpg',
    fallbackVisual: 'ecommerce',
    shortDescription:
      'A minimalist audio and lifestyle storefront featuring live cart state, variant selection, and a streamlined checkout flow.',
    fullDescription:
      'Built to deliver a calm, high-conversion shopping experience with instant category filtering, slide-over shopping bag management, and database-backed order persistence.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    features: [
      'Live search, price range sorting, and color variant switching',
      'Slide-over cart drawer with real-time quantity and subtotal updates',
      'Structured MySQL catalog and secure server-side order submission',
      'Mobile-first product cards designed for effortless thumb checkout',
    ],
    githubUrl: '[GITHUB_REPO_URL]',
    liveUrl: '[LIVE_URL]',
  },
  {
    id: 'weather-application',
    title: 'Weather Application',
    category: 'Web App',
    year: '2025',
    role: 'Frontend Developer',
    // No external screenshot required — renders a crisp bespoke Weather UI illustration (or add your image path here)
    fallbackVisual: 'weather',
    shortDescription:
      'A clean real-time weather dashboard delivering hourly forecasts, 7-day outlooks, air quality metrics, and unit switching.',
    fullDescription:
      'A fast, API-driven weather companion designed around clarity at a glance. Users can search any city worldwide, inspect humidity, wind, and UV data, and save favorite locations for one-tap checks.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Weather API'],
    features: [
      'Instant city autocomplete with geolocation detection support',
      'Hourly temperature trend strip and 7-day forecast breakdown',
      'Seamless Celsius / Fahrenheit unit toggle persisted locally',
      'Adaptive visual atmosphere based on day, night, and sky conditions',
    ],
    githubUrl: '[GITHUB_REPO_URL]',
    liveUrl: '[LIVE_URL]',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Full-Stack',
    year: '2025',
    role: 'Full-Stack Developer',
    // Renders a crisp bespoke Student Portal UI illustration (or add your own screenshot path here)
    fallbackVisual: 'student',
    shortDescription:
      'An academic administration portal for managing student enrollments, attendance records, course grades, and transcripts.',
    fullDescription:
      'Engineered to streamline administrative workflows for schools and training cohorts. The platform pairs an intuitive frontend table interface with structured PHP/MySQL CRUD operations and role-aware views.',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    features: [
      'Complete CRUD directory for student profiles, cohorts, and courses',
      'Fast live search, department filtering, and sortable grade tables',
      'Attendance tracking matrix with automatic percentage summaries',
      'Relational MySQL database schema with validated form inputs',
    ],
    githubUrl: '[GITHUB_REPO_URL]',
    liveUrl: '[LIVE_URL]',
  },
];

// ----------------------------------------------------------------------------
// 5. SERVICES
// ----------------------------------------------------------------------------
export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    description:
      'End-to-end creation of fast, scalable websites built with clean semantic markup, SEO foundations, and reliable deployment.',
    deliverables: ['Custom multi-page or landing sites', 'SEO & OpenGraph setup', 'Form & CMS/API integration'],
    icon: 'code',
  },
  {
    id: 'frontend-development',
    number: '02',
    title: 'Frontend Development',
    description:
      'Interactive React.js and modern JavaScript web applications engineered for smooth state management, speed, and maintainability.',
    deliverables: ['Component-driven React UIs', 'REST API data integration', 'Accessible interactive controls'],
    icon: 'layout',
  },
  {
    id: 'website-design',
    number: '03',
    title: 'Website Design',
    description:
      'Thoughtful UI/UX design focused on clear typographic hierarchy, balanced spacing, and cohesive dark/light visual systems.',
    deliverables: ['Wireframes & visual direction', 'Design systems & tokens', 'Micro-interaction prototyping'],
    icon: 'palette',
  },
  {
    id: 'responsive-design',
    number: '04',
    title: 'Responsive Web Design',
    description:
      'Mobile-first layouts tested across smartphones, tablets, and wide desktop monitors so every visitor gets a crisp experience.',
    deliverables: ['Fluid grid & breakpoint tuning', 'Touch-friendly navigation', 'Cross-browser verification'],
    icon: 'smartphone',
  },
  {
    id: 'maintenance-optimization',
    number: '05',
    title: 'Maintenance & Optimization',
    description:
      'Auditing and refining existing websites to improve Core Web Vitals, accessibility scores, visual polish, and content updates.',
    deliverables: ['Performance & image tuning', 'Accessibility & contrast fixes', 'Ongoing feature updates'],
    icon: 'gauge',
  },
];

// ----------------------------------------------------------------------------
// 6. EDUCATION TIMELINE
// ----------------------------------------------------------------------------
export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    institution: '[SCHOOL/UNIVERSITY]',
    qualification: '[COURSE] — e.g. B.Sc. in Computer Science / Software Engineering',
    years: '[YEARS] — e.g. 2022 – 2026',
    location: '[LOCATION]',
    description:
      'Focused on web technologies, human-computer interaction, relational databases, and software engineering fundamentals.',
    highlights: [
      'Built academic full-stack projects using JavaScript, PHP, Python, and MySQL',
      'Collaborated in team sprints practicing Git version control and UI prototyping',
    ],
  },
  {
    id: 'edu-2',
    institution: '[SCHOOL/UNIVERSITY]',
    qualification: '[COURSE] — e.g. Frontend Engineering & UI Design Track',
    years: '[YEARS] — e.g. 2021 – 2022',
    location: '[LOCATION]',
    description:
      'Intensive practical foundation in HTML5 semantics, modern CSS layout systems, responsive design, and JavaScript problem-solving.',
    highlights: [
      'Completed 10+ responsive web builds with strict accessibility and clean code standards',
      'Developed foundational visual design intuition around spacing, color, and type',
    ],
  },
];

// ----------------------------------------------------------------------------
// 7. WORK EXPERIENCE TIMELINE
// ----------------------------------------------------------------------------
export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Freelance Frontend Developer & UI Designer',
    company: 'Freelance',
    type: 'Contract / Remote',
    dates: '[DATES] — e.g. 2024 – Present',
    location: '[LOCATION]',
    achievements: [
      'Designed and shipped custom responsive websites for local businesses, dining brands, and independent creators using HTML5, CSS3, JavaScript, and React.',
      'Improved page load speed and mobile usability across client builds through asset optimization, clean semantic structure, and accessible navigation.',
      'Partnered directly with clients from discovery wireframes through live deployment on Netlify and GitHub Pages.',
    ],
  },
  {
    id: 'exp-2',
    role: 'Junior Web Developer Intern',
    company: '[COMPANY_NAME]',
    type: 'Internship',
    dates: '[DATES] — e.g. Jun 2024 – Dec 2024',
    location: '[LOCATION]',
    achievements: [
      'Translated Figma interface specs into reusable frontend components and responsive landing pages with cross-browser parity.',
      'Connected frontend forms and admin dashboards to PHP and MySQL endpoints while maintaining clean Git pull-request workflows.',
      'Resolved UI alignment bugs and enhanced keyboard navigation across core customer-facing pages.',
    ],
  },
];

// ----------------------------------------------------------------------------
// 8. CERTIFICATIONS & ACHIEVEMENTS
// ----------------------------------------------------------------------------
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-1',
    title: 'Frontend Developer (React) Professional Certificate',
    issuer: '[ISSUING_INSTITUTION — e.g. Meta / Coursera]',
    date: '2026',
    category: 'Professional',
    credentialId: 'CERT-GJ-2026-01',
    summary:
      'Verified competency in modern React component architecture, state management, responsive styling, and frontend testing.',
  },
  {
    id: 'cert-2',
    title: 'Responsive Web Design & Accessibility',
    issuer: '[ISSUING_INSTITUTION — e.g. freeCodeCamp]',
    date: '2025',
    category: 'Online Courses',
    credentialId: 'CERT-GJ-2025-04',
    summary:
      '300+ hours of hands-on coursework covering semantic HTML5, CSS Grid, Flexbox, fluid typography, and WCAG contrast standards.',
  },
  {
    id: 'cert-3',
    title: 'JavaScript Algorithms & Data Structures',
    issuer: '[ISSUING_INSTITUTION — e.g. freeCodeCamp]',
    date: '2025',
    category: 'Online Courses',
    credentialId: 'CERT-GJ-2025-07',
    summary:
      'Mastered functional programming, ES6+ syntax, asynchronous patterns, and algorithmic problem-solving in JavaScript.',
  },
  {
    id: 'cert-4',
    title: 'Full-Stack PHP & MySQL Intensive Workshop',
    issuer: '[TRAINING_CENTER]',
    date: '2024',
    category: 'Technical Training',
    credentialId: 'TRN-GJ-2024-11',
    summary:
      'Practical technical training in relational database design, prepared SQL statements, and dynamic server-side web applications.',
  },
  {
    id: 'cert-5',
    title: 'Best UI/UX Design — Campus Web Hackathon',
    issuer: '[COMPETITION_OR_UNIVERSITY]',
    date: '2025',
    category: 'Awards',
    credentialId: 'AWD-GJ-2025-02',
    summary:
      'Awarded top visual design and usability distinction out of 24 competing student engineering teams within a 48-hour build.',
  },
  {
    id: 'cert-6',
    title: 'Academic Excellence in Web Systems',
    issuer: '[SCHOOL/UNIVERSITY]',
    date: '2024',
    category: 'Awards',
    credentialId: 'AWD-GJ-2024-09',
    summary:
      'Recognized for top project execution and clean software documentation in Web Application Architecture.',
  },
];

// ----------------------------------------------------------------------------
// 9. BLOG POSTS (3 EDITORIAL ARTICLES)
// ----------------------------------------------------------------------------
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'css-architecture-tips',
    title: '5 Practical CSS & Layout Habits That Instantly Elevate Frontend UIs',
    topic: 'Frontend Tips',
    date: 'November 12, 2026',
    readTime: '4 min read',
    visualTheme: 'frontend',
    excerpt:
      'Small spatial and typographic decisions—like consistent spacing rhythms, optical dark-mode contrast, and fluid type—make interfaces feel genuinely intentional.',
    content: [
      'Great frontend interfaces rarely depend on flashy effects. More often, they feel effortless because spacing, typography, and hierarchy follow a predictable system.',
      'First, establish a disciplined spacing scale and ensure outer container padding is always greater than or equal to inner gaps between child elements. This creates immediate visual calm.',
      'Second, embrace dark-mode optical compensation: crisp white text on pure black can cause halation, whereas a deep midnight navy canvas paired with off-white text and subtle hairline borders keeps reading comfortable.',
      'Third, animate only GPU-composited properties like transform and opacity. Avoiding layout-shifting transitions keeps interactions crisp on every smartphone and laptop.',
      'Finally, always test keyboard navigation and focus rings early—accessibility is easiest and cleanest when built into the foundation from line one.',
    ],
  },
  {
    id: 'learning-journey-story',
    title: 'From Curiosity to Shipping Real Apps: My Frontend Learning Journey',
    topic: 'Learning Journey',
    date: 'October 24, 2026',
    readTime: '5 min read',
    visualTheme: 'journey',
    excerpt:
      'How moving past tutorial loops into building projects like EdgeJournal and UCL Zone transformed the way I think about code and user experience.',
    content: [
      'Early in my journey, it was tempting to watch endless tutorials without building anything from scratch. Real growth started the day I opened a blank editor and decided to build projects I genuinely wanted to use.',
      'Building a football match portal (UCL Zone) taught me how to structure dense sports statistics so mobile users can scan scores in under two seconds.',
      'Creating EdgeJournal pushed me deeper into state management, data calculations, and designing calm workflows where users input complex numbers without friction.',
      'Learning Python, PHP, and MySQL alongside frontend React also gave me empathy for backend data contracts—making me a stronger, more versatile frontend developer.',
    ],
  },
  {
    id: 'edgejournal-case-study',
    title: 'Case Study: Designing EdgeJournal for Speed, Focus & Clarity',
    topic: 'Project Case Study',
    date: 'September 30, 2026',
    readTime: '6 min read',
    visualTheme: 'casestudy',
    excerpt:
      'A behind-the-scenes breakdown of the UX decisions, tabular typography, and client-side analytics architecture behind my Personal Trading Journal app.',
    content: [
      'Most trading spreadsheets fail because logging trades feels tedious, causing traders to abandon their journal after two weeks. For EdgeJournal, the primary goal was reducing logging friction to under 20 seconds.',
      'I chose a dark-first palette with restrained electric-blue accents so equity curves and profit/loss metrics stand out without visual fatigue during long market sessions.',
      'Every numerical column uses tabular numerals (font-variant-numeric: tabular-nums) so decimal points and currency figures align vertically across rows—an essential detail for financial UIs.',
      'By keeping the calculation engine modular on the client side, metrics like win rate and risk-reward ratios update instantaneously as new entries are added.',
    ],
  },
];

// ----------------------------------------------------------------------------
// 10. TESTIMONIALS
// ----------------------------------------------------------------------------
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'George turned our rough restaurant concept into a fast, elegant website that guests love using on mobile. Table reservation inquiries increased noticeably within the first month after launch.',
    name: 'Daniel Carter',
    role: 'Hospitality Manager',
    organization: 'Luminaire Bistro (Placeholder)',
    initials: 'DC',
  },
  {
    id: 'test-2',
    quote:
      'Working with George on frontend components was seamless. He writes clean, well-structured code, catches responsive edge cases early, and communicates progress clearly at every step.',
    name: 'Amara Okafor',
    role: 'Senior Web Engineer',
    organization: 'Digital Studio Collaborator (Placeholder)',
    initials: 'AO',
  },
  {
    id: 'test-3',
    quote:
      'Rarely do you find a junior developer with such a sharp eye for spacing, typography, and usability. George delivered our web portal ahead of schedule and made updates effortless.',
    name: 'Sofia Lindqvist',
    role: 'Product Lead',
    organization: 'Northstar Projects (Placeholder)',
    initials: 'SL',
  },
];
