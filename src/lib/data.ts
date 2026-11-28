export const skills = {
  languages: ['JavaScript (ES5/ES6+)', 'TypeScript', 'Python'],
  frontend: [
    'HTML',
    'CSS',
    'Tailwind CSS',
    'ShadCN',
    'React.js',
    'Next.js',
    'Bootstrap',
    'Redux Toolkit',
    'Context API',
    'TanStack Query',
  ],
  backend: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication'],
  database: ['MongoDB', 'MySQL'],
  tools: [
    'Git',
    'GitHub',
    'GitLab',
    'Axios',
    'Firebase',
    'Zod',
    'Framer Motion',
    'NPM',
    'Vite',
    'JIRA',
    'Agile/Scrum',
  ],
  'UI/UX': ['Figma', 'Responsive Design', 'SEO Optimization'],
  'AI tools': ['ChatGPT', 'Claude AI', 'GitHub Copilot'],
}

export const projects = [
  {
    title: 'Cloth Store',
    description:
      'Full stack e-commerce platform with secure payments (SSLCommerz, Cash on Delivery), a role-based admin dashboard for orders, products and users, order tracking and automated email notifications.',
    image: '/cloth_store.png',
    tags: ['React.js', 'Context API', 'Tailwind CSS', 'MongoDB', 'Express.js'],
    demoLink: 'https://cloth-store-smoky.vercel.app',
    sourceLink: 'https://github.com/ragibBarket317/cloth-store',
  },
  {
    title: 'Expense Tracker App',
    description:
      'Redux-powered expense tracking system with real-time summaries and analytics, full CRUD functionality and persistent database storage.',
    image: '/expense-tracker.png',
    tags: ['Next.js', 'Redux Toolkit', 'Tailwind CSS', 'MongoDB', 'Express.js'],
    demoLink: 'https://expense-tracker-ecru-six.vercel.app',
    sourceLink:
      'https://github.com/ragibBarket317/expense-tracker-app-with-nextjs',
  },
  {
    title: 'Weather Dashboard',
    description:
      'This is the weather dashboard project, which is a web application that provides real-time weather information for a location.',
    image: '/weather.png',
    tags: ['React', 'OpenWeather API'],
    demoLink: 'https://weather-dashboard-omega.vercel.app',
    sourceLink: 'https://github.com/ragibBarket317/weather-dashboard',
  },
]

export const experiences = [
  {
    title: 'Associate Software Engineer',
    company: 'Codemen Solutions Ltd, Dhaka',
    duration: 'Mar 2026 – Present',
    description: [
      'Developed frontend dashboards and HITL review workflows for a document processing platform, including audit logs, confidence scoring, usage tracking, and real-time data editing with API integration.',
      'Developed server-side dashboards with filtering, pagination, debounced search, and CSV export capabilities.',
      'Built a Node.js-based IoT telemetry pipeline for LoRa sensor data processing with cron jobs and state management.',
      'Developed IoT monitoring dashboards with downtime analytics, interactive maps, and data export features using Next.js.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'PharmAid-Rx, Gulshan 2, Dhaka',
    duration: 'Sep 2025 – Feb 2026',
    description: [
      'Developed an inventory management system handling 22,000+ medicine records using React, Vite, and Tailwind CSS.',
      'Built purchase, sales, POS, supplier, and stock management modules with REST API integration.',
      'Developed analytics dashboards and a customer-facing e-commerce platform using Next.js with SSR, CSR, and SEO optimization.',
    ],
  },
  {
    title: 'Frontend Developer',
    company: 'Codexlab BD, Mirpur 1, Dhaka',
    duration: 'Feb 2025 – Aug 2025',
    description: [
      'Built a SaaS e-commerce platform using Next.js with reusable components and SSR/CSR/SSG rendering strategies.',
      'Integrated REST APIs for product, user, and order management with optimized UX through caching and pagination.',
      'Implemented analytics and conversion tracking using Google Analytics and Facebook Pixel.',
    ],
  },
  {
    title: 'Junior Frontend Developer',
    company: 'AlignDots, Dhaka (Remote)',
    duration: 'Jul 2024 – Jan 2025',
    description: [
      'Developed healthcare dashboards with responsive UI, data visualization, and export features.',
      'Implemented theme customization, multilingual support, and REST API integrations.',
    ],
  },
]

export const education = [
  {
    institution: 'Prime University',
    degree: 'B.Sc. in Computer Science & Engineering',
    duration: '2022 – 2026',
    content:
      'Bachelor of Science in Computer Science and Engineering at Prime University, Dhaka.',
  },
  {
    institution: 'Lalmonirhat Govt. College',
    degree: 'Higher Secondary Certificate (HSC)',
    duration: '2016 - 2018',
    content:
      'I completed my class 12 high school education at Lalmonirhat Govt. College, Lalmonirhat, where I studied in Science group.',
  },
]
