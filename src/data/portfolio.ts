export type PortfolioLink = { label: string; href: string }
export type Project = {
  title: string
  description: string
  tags: string[]
  category: 'Personal project' | 'Professional work' | 'Learning project'
  links?: PortfolioLink[]
}

export const civicConnect = {
  title: 'CivicConnect',
  subtitle: 'Citizen Services & Grievance Management Portal',
  description: 'A deployed full-stack civic-service application that connects citizens, officers, department managers and administrators through an end-to-end complaint lifecycle.',
  live: 'https://citizen-services-grievance-portal.onrender.com/',
  repository: 'https://github.com/manipillutla/citizen-services-grievance-portal',
  tags: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Flyway', 'Spring Security', 'Docker'],
  features: [
    'Rule-based complaint routing, priority calculation and department assignment',
    'Role-based access, JWT authentication, session management and audit history',
    'SLA tracking, notifications, feedback and operational reporting',
    'Render deployment with Neon PostgreSQL and documented migration history',
  ],
  metrics: [
    { value: '4', label: 'Role-based workspaces' },
    { value: '78', label: 'Backend tests passed' },
    { value: '155', label: 'Frontend tests passed' },
    { value: '18', label: 'Hosted migrations applied' },
  ],
}

export const uniformStore = {
  title: 'B2B Uniform Store for Hospitals',
  category: 'Professional work',
  role: 'Full Stack Developer',
  description: 'A multi-hospital healthcare e-commerce platform where staff order uniforms using company allowances, purchase orders or cards. Each hospital has its own catalogue, pricing, branding and purchasing rules, with a separate admin portal and SAP order integration.',
  architecture: '15+ backend services, a micro-frontend storefront and a dedicated administration portal.',
  contributions: [
    'Built SAP order and shipment tracking for shoppers and support teams.',
    'Implemented embroidery options, pricing, admin templates and checkout integration.',
    'Developed allowance rules, manager approval workflows and email notifications.',
    'Implemented cXML PunchOut purchasing integration and searchable, sanitized logs.',
    'Built an SAP mock server for testing order updates independently of SAP.',
  ],
  improvements: [
    { challenge: 'Cart consistency', solution: 'Consolidated embroidery removal into a single cart update so the garment remains in the cart.' },
    { challenge: 'Messaging reliability', solution: 'Enabled listeners to resume processing automatically after a lost messaging connection.' },
    { challenge: 'Approval notification reliability', solution: 'Persisted email work with the order-step update and added retry handling.' },
    { challenge: 'Sensitive log data', solution: 'Masked sensitive fields before storing purchasing-system logs.' },
  ],
  stack: [
    { group: 'Backend & data', items: ['Java 25', 'Spring Boot 4', 'Node.js', 'Express', 'SQL Server', 'Redis', 'Solace'] },
    { group: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Micro-frontends'] },
    { group: 'Platforms', items: ['commercetools', 'Contentful', 'SAP', 'Microsoft Entra ID'] },
    { group: 'Delivery & testing', items: ['Azure Kubernetes (AKS)', 'Docker', 'GitLab CI/CD', 'Vitest', 'Playwright', 'Testcontainers'] },
  ],
  delivery: 'Automated tests, code quality and security scans, small reviewable merge requests and post-deployment verification with the test team.',
  resumeHighlights: [
    'Implemented SAP order tracking, embroidery and checkout features, allowance and approval workflows, cXML PunchOut and an SAP mock server in a team maintaining a 15+ service platform.',
    'Improved cart consistency, message listener recovery, approval-email persistence and retry handling, and sensitive log-data masking.',
  ],
}

export const portfolio = {
  name: 'Manikanta Pillutla',
  headline: 'Java Full Stack Developer',
  location: 'India',
  availableFor: 'Open to full-time and freelance opportunities',
  email: 'manikantapillutla9@gmail.com',
  github: 'https://github.com/manipillutla',
  about: [
    'I am a Java full-stack developer with experience in full-time software engineering and freelance development, focused on reliable backend services and practical web applications.',
    'My work spans REST APIs, Spring Boot, relational databases, secure authentication, React interfaces and deployment workflows. I enjoy turning business requirements into maintainable, tested software.',
  ],
  education: [
    { degree: 'B.Tech in Computer Science and Engineering', institution: 'Prasad V. Potluri Siddhartha Institute of Technology' },
  ],
  skills: [
    { group: 'Backend engineering', items: ['Java', 'Spring Boot', 'Spring Security', 'Spring Batch', 'REST APIs', 'Microservices', 'Hibernate', 'Kafka', 'Node.js'] },
    { group: 'Frontend development', items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux'] },
    { group: 'Data & persistence', items: ['PostgreSQL', 'MySQL', 'Oracle', 'SQL Server', 'MongoDB', 'Redis', 'SQL', 'JPA', 'Flyway', 'Solace'] },
    { group: 'Testing', items: ['JUnit', 'Mockito', 'Vitest', 'Playwright', 'Testcontainers', 'Jest', 'React Testing Library', 'Selenium', 'Postman'] },
    { group: 'Build & delivery', items: ['Git', 'Maven', 'Gradle', 'Docker', 'GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'IntelliJ IDEA'] },
    { group: 'Cloud & hosting', items: ['Azure Kubernetes (AKS)', 'AWS', 'EC2', 'S3', 'RDS', 'Firebase', 'Render', 'Neon', 'Vercel', 'Netlify'] },
  ],
  projects: [
    { title: 'Support Migration & Batch Processing', description: 'Contributed to migration and batch processing workflows involving millions of records. Developed backend services for data processing and integration.', tags: ['Java', 'Spring Boot', 'Kafka', 'Oracle DB', 'Datadog', 'React.js', 'Node.js'], category: 'Professional work' },
    { title: 'Enterprise Healthcare Search', description: 'Developed features for a healthcare search application, including responsive React interfaces, search functionality and backend service optimization.', tags: ['Java', 'Spring Boot', 'React.js', 'TypeScript', 'MySQL', 'Redis', 'Stripe API'], category: 'Professional work' },
    { title: 'Chelto · Food Ordering Notification System', description: 'Developed full-stack food ordering features and REST APIs for authentication, products and order processing, with notification and cross-platform integrations.', tags: ['React.js', 'Java', 'Spring Boot', 'MySQL', 'Firebase', 'Android', 'Microservices'], category: 'Professional work' },
    { title: 'Employee Management Backend', description: 'HR management REST backend covering employee lifecycle, attendance, task management, payroll and performance reviews, with Swagger documentation.', tags: ['Java', 'Spring Boot', 'MySQL', 'JPA', 'Swagger', 'Maven'], category: 'Personal project', links: [{ label: 'Source code', href: 'https://github.com/manikantapillutla/employees-management-BE' }] },
    { title: 'Real-Time Chat Application', description: 'A chat application exploring WebSocket communication, message security and responsive interfaces.', tags: ['Java', 'Spring Boot', 'WebSocket', 'React.js', 'MongoDB', 'Socket.io'], category: 'Personal project' },
    { title: 'CRUD Operations with H2 Database', description: 'Spring Boot CRUD APIs using an H2 in-memory database, Spring Data JPA and an H2 console for local data inspection.', tags: ['Java', 'Spring Boot', 'H2', 'JPA', 'REST APIs'], category: 'Learning project', links: [{ label: 'Source code', href: 'https://github.com/manikantapillutla/GoodRead-JPA' }] },
    { title: 'Java Streams Data Processing', description: 'Examples of filtering, sorting and transforming collections with Java Streams and lambda expressions.', tags: ['Java', 'Streams', 'Lambdas', 'Collections'], category: 'Learning project', links: [{ label: 'Source code', href: 'https://github.com/manikantapillutla/Java-Streams' }] },
  ] satisfies Project[],
  experience: [
    {
      role: 'Freelance Full Stack Developer', company: 'Independent / self-employed',
      highlights: [
        'Focused on independent software development and small-scale freelance projects.',
        'Built and deployed CivicConnect, a complete citizen-services grievance portal.',
        'Designed, implemented, tested and documented full-stack applications with secure APIs and relational databases.',
      ],
      skills: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Testing', 'Docker'],
    },
    {
      role: 'Software Developer', company: 'Slope Rate Techno Private Limited',
      highlights: [
        'Developed Java/Spring Boot services and built or integrated 20+ REST APIs across B2B healthcare e-commerce and enterprise healthcare applications.',
        'Contributed to the B2B Uniform Store, including SAP order tracking, embroidery and checkout, allowance approvals, cXML integration and reliability improvements.',
        'Implemented authentication and authorization with Spring Security and JWT.',
        'Developed responsive React components and collaborated on API integration.',
        'Created unit and integration tests using JUnit and Mockito.',
        'Automated builds and deployment with GitHub Actions and GitLab CI/CD; supported Docker and AKS releases and resolved production defects.',
        'Collaborated in Agile teams through sprint planning, code reviews and delivery.',
      ],
      skills: ['Java', 'Spring Boot', 'React.js', 'REST APIs', 'SQL', 'Docker', 'AKS', 'JUnit'],
    },
    {
      role: 'Software Development Intern', company: 'Slope Rate Techno Private Limited',
      highlights: [
        'Contributed to Java and Spring Boot backend development and REST API implementation.',
        'Supported MySQL database operations, debugging, testing and API integration.',
      ],
      skills: ['Java', 'Spring Boot', 'MySQL', 'Hibernate', 'Git', 'JUnit'],
    },
  ],
}
