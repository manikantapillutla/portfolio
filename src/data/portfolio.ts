export type PortfolioLink = {
  label: string
  href: string
}

export type PortfolioProject = {
  title: string
  description: string
  tags: string[]
  links?: PortfolioLink[]
}

export type PortfolioExperience = {
  role: string
  company: string
  period: string
  startDate: string
  endDate: string
  highlights: string[]
  skills?: string[]
}

export type Portfolio = {
  name: string
  headline: string
  location?: string
  availableFor?: string
  about: string[]
  education?: {
    degree: string
    institution: string
    year: string
    description?: string
  }[]
  links: {
    primary: PortfolioLink[]
    secondary?: PortfolioLink[]
  }
  skills: Array<{
    group: string
    items: string[]
  }>
  projects: PortfolioProject[]
  experience: PortfolioExperience[]
  contact: {
    email?: string
    message: string
  }
}

/**
 * Edit this file to update your portfolio content.
 * Keep links empty until you’re ready (no broken URLs needed).
 */
export const portfolio: Portfolio = {
  name: 'Manikanta Pillutla',
  headline: 'Java Full Stack Developer with 2+ years of experience building scalable web applications.',
  location: 'Hyderabad, India',
  availableFor: 'Freelance • Internship • Full-time',
  about: [
    'Java Full Stack Developer with 2+ years of professional experience in designing, developing, and deploying scalable web applications using Spring Boot, React.js, and modern cloud technologies.',
    'Expertise in building RESTful APIs, microservices architecture, and responsive front-end interfaces with a strong focus on performance, security, and user experience.',
    'Passionate about solving complex problems and delivering high-quality, maintainable code that meets business requirements and exceeds user expectations.',
  ],
  education: [
    {
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'Prasad V Potluri Siddhartha Institiue of Technology',
      year: '2019-2023',
      description: 'Graduated with First Class distinction, specialized in Software Engineering and Web Technologies'
    }
  ],
  links: {
    primary: [
      { label: 'Email', href: 'mailto:manijavadeveloper99@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
    ],
    secondary: [{ label: 'Resume', href: '/resume.md' }],
  },
  skills: [
    { group: 'Backend', items: ['Java', 'Spring Boot', 'Spring Batch','Microservices', 'REST APIs', 'Hibernate','Kafka','Nodejs'] },
    { group: 'Frontend', items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux'] },
    { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQL', 'JPA'] },
    { group: 'Testing', items: ['JUnit', 'Mockito', 'Jest', 'React Testing Library', 'Selenium'] },
    { group: 'Tools & DevOps', items: ['Git', 'Maven', 'Gradle', 'Docker', 'Jenkins', 'Postman', 'IntelliJ IDEA'] },
    { group: 'Cloud & Deployment', items: ['AWS', 'AWS EC2', 'AWS S3', 'AWS RDS', 'Firebase', 'Vercel', 'Netlify'] },
  ],
  projects: [
    {
      title: 'Support Migration & Batch Processing',
      description:
        'Worked on migration and batch processing workflows involving millions of records. Developed backend services using Java, Spring Boot, Kafka and Oracle DB.',
      tags: ['Java', 'Spring Boot', 'React.js','Java','Kafka','Oracle DB','Node.js','Datadog'],
      links: [
        // { label: 'Live Demo', href: '#' },
        // { label: 'Code', href: 'https://github.com/your-username/ecommerce-platform' }
      ]
    },

    {
      title: 'Enterprise Application for Healthcare Search',
      description:
        'Developed healthcare search application features using React.js, TypeScript, Java and Spring Boot. Implemented advanced search functionality and optimized backend services.',
      tags: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Redis', 'MySQL', 'Stripe API'],
      links: [
        // { label: 'Live Demo', href: '#' },
        // { label: 'Code', href: 'https://github.com/your-username/ecommerce-platform' }
      ]
    },
    {
      title: 'Employee Management Backend',
      description: 'Enterprise-grade HR management system backend with comprehensive modules for employee lifecycle, attendance tracking, task management, payroll processing, and performance reviews. Features RESTful APIs with Swagger documentation and MySQL database integration.',
      tags: ['Java', 'Spring Boot', 'MySQL', 'JPA', 'Swagger', 'REST APIs', 'Maven'],
      links: [
        // { label: 'Live Demo', href: '#' },
        { label: 'Code', href: 'https://github.com/manikantapillutla/employees-management-BE' }
      ]
    },
    
    {
      title: 'Chelto - Food Ordering Notification System',
      description: 'Developed full-stack e-commerce features using React.js, Spring Boot and MySQL. Built 15+ REST APIs for authentication, products and order processing while improving responsiveness and database performance.',
      tags: [ 'React.js','Java','Spring Boot','MySQL','Firebase', 'Android', 'Microservices', 'Desktop App', 'Git', 'Cross-platform'],
      links: [
        // { label: 'Live Demo', href: '#' },
        // { label: 'Code', href: 'https://github.com/hrchelto/Chelto-Vendor-App' }
      ]
    },
    {
      title: 'Real-Time Chat Application',
      description: 'Scalable chat platform with WebSocket support, message encryption, and mobile-responsive design using Spring Boot and React.',
      tags: ['Java', 'Spring Boot', 'WebSocket', 'React.js', 'MongoDB', 'Socket.io'],
      links: [
        // { label: 'Live Demo', href: '#' },
        { label: 'Code', href: 'https://github.com/your-username/chat-application' }
      ]
    },
    {
      title: 'CRUD Operations with H2 Database',
      description: 'Spring Boot application demonstrating comprehensive CRUD operations using H2 in-memory database. Features RESTful APIs for data manipulation, automatic table creation, and real-time data management with web-based H2 console for database administration.',
      tags: ['Java', 'Spring Boot', 'H2 Database', 'JPA', 'REST APIs', 'CRUD Operations', 'Spring Data JPA'],
      links: [
        // { label: 'Live Demo', href: '#' },
        { label: 'Code', href: 'https://github.com/manikantapillutla/GoodRead-JPA' }
      ]
    },
    {
      title: 'Java Streams Data Processing',
      description: 'Java project that shows how to use Streams for working with data. Includes filtering, sorting, and processing lists of information using modern Java features like lambda expressions.',
      tags: ['Java', 'Java Streams', 'Lambda Expressions', 'Functional Programming', 'Data Processing', 'Collections', 'Parallel Processing'],
      links: [
        // { label: 'Live Demo', href: '#' },
        { label: 'Code', href: 'https://github.com/manikantapillutla/Java-Streams' }
      ]
    },
  ],
  experience: [
    {
      role: 'Java Developer',
      company: 'Slope Rate Techno Private Limited.',
      period: 'Oct 2024 — Present',
      startDate: ' Oct 2024',
      endDate: 'Present',
      highlights: [
  'Developed scalable backend microservices using Java 8+ and Spring Boot, delivering high-performance enterprise applications.',
  
  'Built and integrated 25+ RESTful APIs, enabling seamless communication between distributed systems and business services.',
  
  'Implemented secure authentication and authorization using Spring Security and JWT, ensuring robust application security.',
  
  'Developed responsive frontend components using React.js, JavaScript, HTML, and CSS, enhancing user experience and usability.',
  
  'Created unit and integration test suites using JUnit and Mockito, improving code quality and application reliability.',
  
  'Automated build and deployment processes with GitHub Actions and AWS EC2, streamlining CI/CD workflows.',
  
  'Resolved production issues and optimized application performance, contributing to improved system stability and uptime.',
  
  'Collaborated within Agile teams through sprint planning, stand-ups, and code reviews to deliver high-quality software solutions.'
],
      skills: ['Java', 'Spring Boot', 'React.js', 'REST APIs', 'Microservices', 'MySQL', 'PostgreSQL', 'Docker', 'AWS', 'JUnit', 'Maven']
    },
    {
      role: 'Intern',
      company: 'Slope Rate Techno Private Limited',
      period: 'Jan 2024 — Sep 2024',
      startDate: '30 Jan 2024',
      endDate: '30 Sep 2024',
      highlights: [
  'Contributed to backend application development using Java and Spring Boot, gaining hands-on experience in enterprise software development.',

  'Designed and implemented RESTful APIs while supporting MySQL database operations to facilitate seamless data processing and integration.',

  'Collaborated on debugging, testing, and API integration activities, helping improve application reliability and performance.'
],
      skills: ['Java', 'Spring Boot', 'Hibernate', 'REST APIs', 'MySQL', 'Git', 'JUnit', 'Maven']
    },
  ],
  contact: {
    email: 'manijavadeveloper99@gmail.com',
    message:
      'Want to collaborate? Send me a message and I’ll reply within 24–48 hours.',
  },
}

