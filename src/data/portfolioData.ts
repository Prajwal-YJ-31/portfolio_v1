import { Profile, SkillCategory, Project, TimelineItem } from '@/types/portfolio';

export const portfolioData: {
  profile: Profile;
  skills: SkillCategory[];
  projects: Project[];
  experience: TimelineItem[];
  education: TimelineItem[];
} = {
  profile: {
    name: 'Prajwal Y J',
    title: 'Product Designer and Developer',
    availability: 'Available for new opportunities',
    location: 'Bengaluru, India',
    email: 'prajwalyj31@gmail.com',
    github: 'https://github.com/Prajwal-YJ-31',
    linkedin: 'https://linkedin.com/in/prajwal-yj',
    behance: 'https://www.behance.net/prajwalyj',
    dribbble: '#',
    bioLead: 'Crafting intuitive user experiences and building robust, scalable web products with pixel-perfect design.',
    bioDescription: 'I am a product designer and developer driven by user empathy, design craft, and robust engineering architectures. Bridging the gap between design systems and full-stack development, I transform complex ideas into intuitive, scalable digital products.',
    typingRoles: [
      'Product Designer & Developer',
      'UI/UX & Design Systems',
      'Full-Stack Web Developer',
      'Creative Problem Solver'
    ],
    stats: [
      { number: 18, suffix: '+', label: 'Completed Projects' },
      { number: 3, suffix: '+', label: 'Years Experience' },
      { number: 250, suffix: '+', label: 'GitHub Commits' },
      { number: 100, suffix: '%', label: 'Client Satisfaction' }
    ],
    quickFacts: [
      { label: 'Based in', value: 'Bengaluru, India 🇮🇳' },
      { label: 'Education', value: 'B.E. Computer Science & Engineering' },
      { label: 'Specialization', value: 'Product Design & Full-Stack Development' },
      { label: 'Languages', value: 'English, Kannada, Hindi' },
      { label: 'Interests', value: 'UI/UX Design, System Design, AI Agents' }
    ]
  },

  skills: [
    {
      category: 'Code & Programming',
      icon: 'code',
      tags: [
        'HTML',
        'CSS',
        'JavaScript',
        'Python',
        'SQL',
        'REST API',
        'Full-Stack Fundamentals'
      ]
    },
    {
      category: 'Product & UI/UX Designer',
      icon: 'design',
      tags: [
        'Design Thinking',
        'Wireframing',
        'Prototyping',
        'Information Architecture',
        'User Flow',
        'Competitive Analysis',
        'Usability Testing',
        'Design Systems',
        'Interaction Design',
        'Product Design',
        'UI Fundamentals',
        'User Empathy',
        'Discovery',
        'Figma',
        'FigJam',
        'Miro',
        'Stitch (Google)',
        'Claude',
        'Gemini',
        'ChatGPT'
      ]
    },
    {
      category: 'Development',
      icon: 'code',
      tags: ['React.js', 'FastAPI', 'Next.js', 'Django']
    },
    {
      category: 'Cloud & DevOps',
      icon: 'cloud',
      tags: ['Git & GitHub', 'AWS', 'Vercel', 'Railways']
    },
    {
      category: 'AI & Tools',
      icon: 'server',
      tags: ['Claude', 'Gemini', 'ChatGPT', 'RAG', 'LLMs & Prompt Engineering', 'LangChain', 'VS Code', 'Postman']
    },
    {
      category: 'Project Mgmt & Systems',
      icon: 'database',
      tags: ['Jira', 'Scrum', 'Agile Methodology', 'Product Requirement Document (PRD)']
    }
  ],

  projects: [
    {
      id: 'brikup-website',
      title: 'Brikup Website - Trust & Service Identity Platform',
      category: 'web',
      categoryName: 'Web Platform',
      badge: 'Live Staging',
      image: '/images/projects/brikup-website.jpg',
      description: 'Official web platform for BrikUp Technologies enabling clients to discover verified service professionals, portfolios, and community-vetted reviews.',
      fullDescription: 'Brikup Website is the flagship web presence and discovery portal for BrikUp Technologies. Engineered with a focus on clarity, responsive performance, and conversion-driven UX, it introduces BrikUp’s trust infrastructure for verifying service experts and booking neighborhood professionals seamlessly.',
      highlights: [
        'Clean editorial product storytelling and responsive landing architecture',
        'Interactive service discovery and verified professional profile showcases',
        'Optimized frontend performance, SEO metadata, and mobile-first UX'
      ],
      technologies: ['Next.js', 'React & React DOM', 'TypeScript', 'Vercel Analytics', 'Socket.IO Client'],
      liveUrl: 'https://staging.brikuptech.com/',
      githubUrl: ''
    },
    {
      id: 'provider-dashboard',
      title: 'Provider Dashboard - Service Partner Console',
      category: 'fullstack',
      categoryName: 'Full Stack',
      badge: 'SaaS Console',
      image: '/images/projects/provider-dashboard.jpg',
      description: 'Dedicated operations workspace for service providers to manage digital credentials, client bookings, service listings, and performance metrics.',
      fullDescription: 'Provider Dashboard equips service partners on the BrikUp ecosystem with an organized command center. Built around clear information architecture and low-friction workflows, it streamlines profile verification tracking, booking status updates, and customer engagement insights.',
      highlights: [
        'Structured information architecture for booking queues and profile verification status',
        'Reusable design-system components with clear status indicators and responsive tables',
        'Integrated REST API endpoints and Firebase services for real-time partner data updates'
      ],
      technologies: ['React.js', 'Next.js', 'TypeScript', 'Firebase', 'REST API'],
      liveUrl: '',
      githubUrl: ''
    },
    {
      id: 'brikup-app',
      title: 'Brikup App - Service Discovery & Booking Experience',
      category: 'fullstack',
      categoryName: 'Product & App',
      badge: 'Product',
      image: '/images/projects/brikup-app.jpg',
      description: 'End-to-end consumer application designed for discovering, comparing, verifying, and booking trusted neighborhood service professionals.',
      fullDescription: 'Brikup App powers the core customer booking journey—translating complex verification checks, service categories, and scheduling flows into a fast, intuitive interface backed by iterative user research, wireframing, and usability testing.',
      highlights: [
        'User-tested discovery, comparison, and booking flows designed in Figma',
        'Verified provider badges, transparent track records, and community review cards',
        'Full-stack integration connecting client requests to partner availability'
      ],
      technologies: ['Dart', 'Flutter', 'Riverpod', 'BLoC', 'Firebase', 'OAuth / Social Sign-In', 'REST', 'Socket.IO'],
      liveUrl: '',
      githubUrl: ''
    },
    {
      id: 'cravio-food-app',
      title: 'Cravio Food Booking App - Food Delivery Platform',
      category: 'web',
      categoryName: 'Web App',
      badge: 'Case Study',
      image: '/images/projects/cravio-app.jpg',
      description: 'Full-featured online food discovery and ordering application with restaurant browsing, dynamic menu filtering, and seamless cart & checkout flows.',
      fullDescription: 'Cravio Food Booking App is an end-to-end food ordering application engineered and designed around intuitive mobile-first user flows—featuring login onboarding, restaurant discovery, rating & dish exploration, menu item details, and streamlined cart checkout.',
      highlights: [
        'Clean restaurant discovery, category filters, and dynamic menu exploration',
        'Interactive shopping cart state management with live item and price updates',
        'UI/UX case study published on Behance with user flows and screen designs'
      ],
      technologies: ['Flutter', 'Express.js', 'JWT', 'REST API', 'Render', 'ImageKit', 'Resend Email', 'MongoDB Atlas'],
      liveUrl: '',
      githubUrl: 'https://github.com/Prajwal-YJ-31/Cravio-food-Delivery-Application',
      caseStudyUrl: 'https://www.behance.net/gallery/245277915/Cravio-a-food-ordering-app'
    }
  ],

  experience: [
    {
      role: 'Software Development Engineer',
      company: 'Tech Innovations Lab',
      period: '2024 - Present',
      bullets: [
        'Architected and deployed responsive full-stack applications serving over 50,000 monthly active users.',
        'Implemented microservices and RESTful API endpoints, reducing average response latency by 35%.',
        'Spearheaded the migration of legacy frontend modules to modern TypeScript and React components.'
      ]
    },
    {
      role: 'Full-Stack Developer Intern',
      company: 'Digital Solutions Corp',
      period: '2023 - 2024',
      bullets: [
        'Collaborated with cross-functional teams to deliver client-facing dashboards and web portals.',
        'Optimized database queries and implemented caching layers using Redis, boosting query speed by 40%.',
        'Automated continuous integration and deployment pipelines using GitHub Actions.'
      ]
    }
  ],

  education: [
    {
      role: 'Bachelor of Engineering (B.E.)',
      company: 'Computer Science & Engineering',
      period: '2020 - 2024',
      bullets: [
        'Graduated with First Class Distinction in Computer Science and Engineering.',
        'Core Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks.',
        'Collegiate hackathon finalist with autonomous developer tooling prototypes.'
      ]
    }
  ]
};
