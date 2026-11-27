const dev = (p) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${p}.svg`

export const profile = {
  name: 'Aravinthan Aravazhi',
  firstName: 'ARAVINTHAN',
  lastName: 'ARAVAZHI',
  role: 'Software Engineer',
  company: 'QuanticTech Analysis',
  joined: 'Sep 2026',
  roles: ['Software Engineer', 'Data Engineer', 'Full-Stack Product Developer', 'Freelancer'],
  email: 'aravindaravazhli@gmail.com',
  phone: '+91 63697 34392',
  location: 'Chennai, Tamil Nadu, India',
  github: 'https://github.com/Arav2002',
  linkedin: 'https://www.linkedin.com/in/aravinth14/',
  resume: '/resume/Aravinthan_Aravazhi_Resume.pdf',
  summary: 'Software Engineer crafting scalable web applications with React, Node.js and cloud technologies. Based in Chennai, India.',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const metrics = [
  { value: 2, suffix: '+', label: 'Years of experience' },
  { value: 9, suffix: '+', label: 'Products & projects shipped' },
  { value: 3, suffix: '', label: 'Live multi-tenant SaaS' },
  { value: 20, suffix: '+', label: 'Technologies in daily use' },
  { value: 4, suffix: '', label: 'Certifications' },
]

export const services = [
  {
    title: 'Full-Stack Web Apps', img: 'laptopDesk',
    text: 'React, Vite and Tailwind front ends on Node/Express APIs with raw-SQL PostgreSQL — built for multi-tenant scale.',
    icon: 'web',
  },
  {
    title: 'Mobile Products', img: 'phone',
    text: 'Flutter apps and automated APK build-and-release pipelines that turn a business brief into a store-ready app.',
    icon: 'mobile',
  },
  {
    title: 'Cloud & DevOps', img: 'servers',
    text: 'AWS EC2, S3 and Cost Explorer automation, Docker Compose deployments, cron jobs and scheduled infrastructure.',
    icon: 'cloud',
  },
  {
    title: 'Auth & Security', img: 'security',
    text: 'Microsoft Entra ID SSO, JWT sessions with silent refresh, role-based access and AES-256-GCM credential encryption.',
    icon: 'shield',
  },
  {
    title: 'Realtime Systems', img: 'analytics',
    text: 'SSE and Socket.IO notification layers that give admins live visibility without page refreshes.',
    icon: 'bolt',
  },
  {
    title: 'AI Integrations', img: 'robot',
    text: 'Azure AI Document Intelligence and ML-assisted workflows wired into dependable production pipelines.',
    icon: 'ai',
  },
]

export const skillCategories = [
  {
    title: 'Languages', img: 'code',
    items: ['JavaScript', 'C#', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend', img: 'dashboard',
    items: ['React 19', 'Vite', 'Flutter', 'Tailwind CSS', 'Bootstrap', 'shadcn/ui'],
  },
  {
    title: 'Backend', img: 'network',
    items: ['Node.js', 'Express', 'Django', 'Blazor', 'REST APIs', 'Socket.IO'],
  },
  {
    title: 'Databases', img: 'dataCenter',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    title: 'Cloud & Integrations', img: 'globe',
    items: ['AWS EC2 / S3', 'Cost Explorer', 'Entra ID / Graph', 'SharePoint', 'Azure AI', 'Razorpay'],
  },
  {
    title: 'Security & DevOps', img: 'circuit',
    items: ['AES-256-GCM', 'JWT Auth', 'Docker', 'Winston', 'Swagger', 'Git'],
  },
  {
    title: 'Mobile',
    img: 'phone',
    items: ['Flutter', 'Android Studio', 'Firebase FCM', 'APK automation'],
  },
  {
    title: 'Tools & Workflow',
    img: 'openOffice',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Visual Studio'],
  },
]

export const techLogos = [
  { name: 'React', src: dev('react/react-original') },
  { name: 'Node.js', src: dev('nodejs/nodejs-original') },
  { name: 'PostgreSQL', src: dev('postgresql/postgresql-original') },
  { name: 'Flutter', src: dev('flutter/flutter-original') },
  { name: 'AWS', src: dev('amazonwebservices/amazonwebservices-plain'), invertDark: true },
  { name: 'Tailwind', src: dev('tailwindcss/tailwindcss-original') },
  { name: 'Vite', src: dev('vitejs/vitejs-original') },
  { name: 'JavaScript', src: dev('javascript/javascript-original') },
  { name: 'Python', src: dev('python/python-original') },
  { name: 'C#', src: dev('csharp/csharp-original') },
  { name: 'Django', src: dev('django/django-plain'), invertDark: true },
  { name: 'Docker', src: dev('docker/docker-original') },
  { name: 'Express', src: dev('express/express-original'), invertDark: true },
  { name: 'MongoDB', src: dev('mongodb/mongodb-original') },
  { name: 'MySQL', src: dev('mysql/mysql-original') },
  { name: 'Firebase', src: dev('firebase/firebase-plain') },
  { name: 'Azure', src: dev('azure/azure-original') },
  { name: 'Git', src: dev('git/git-original') },
  { name: 'Figma', src: dev('figma/figma-original') },
  { name: 'Postman', src: dev('postman/postman-original') },
]

export const experience = [
  {
    company: 'QuanticTech Analysis',
    img: 'teamCoding',
    logo: '/logos/quantic.webp',
    href: 'https://quantictech.ai/',
    role: 'Software Engineer',
    period: 'Sep 2026 – Present',
    current: true,
    summary:
      'Joined the engineering team in September 2026 to build and ship product features end to end across the stack.',
    points: [
      'Designing and delivering full-stack features across React front ends, Node.js services and SQL data models.',
      'Bringing multi-tenant SaaS, cloud and security practices from earlier product work into a new team.',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    company: 'JBB Softech Private Limited',
    img: 'teamFlat',
    logo: '/logos/jbb-mark.webp',
    href: 'https://jbbsoftech-8b467.web.app/',
    role: 'Software Engineer · Product Lead',
    period: 'Jun 2025 – Aug 2026',
    summary:
      'Led product development for three live multi-tenant SaaS products and a government AI screening platform.',
    points: [
      'VisualWalkin — owned product direction for a self-service 360° virtual tour platform with automated media processing and real-time content sync across tenants.',
      'Appifyours — shipped a no-code mobile app generator with one-click APK build-and-release automation.',
      'MyList4U — built a tenant-isolated QR menu SaaS with an SSE notification system covering 6 business event types.',
      'Breast Cancer Detection AI — delivered a Tamil Nadu Government screening platform with batch scan upload and automated reports on AWS EC2.',
    ],
    tech: ['React', 'Node.js', 'Flutter', 'Django', 'PostgreSQL', 'AWS'],
  },
  {
    company: 'AI Lab Technologies',
    img: 'deskWork',
    logo: '/logos/ailab.webp',
    href: 'https://www.ailabtech.com.sg/',
    role: 'Junior Software Engineer',
    period: 'Feb 2024 – Dec 2024',
    summary: 'Built enterprise .NET systems and AI-assisted automation for internal and client teams.',
    points: [
      'Aeroxpress — 3-tier aircraft rental management system with secure role-based access control.',
      'AI-Powered Payroll — extracted data from source documents with Azure AI Document Intelligence, removing manual re-entry.',
      'Enhanced ERP modules for project cost tracking and operational reporting.',
    ],
    tech: ['C#', 'Blazor', 'SQL', 'Azure AI'],
  },
]

export const projects = [
  {
    title: 'VisualWalkin', img: 'vr',
    tag: 'Product · JBB Softech',
    text: 'Self-service 360° virtual tour SaaS where tenant businesses create and manage their own showrooms with automated media processing.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    from: '#7a5a1f',
    to: '#c9a24f',
    glyph: '360',
    href: 'https://visualwalkin.com',
  },
  {
    title: 'Appifyours', img: 'phone',
    tag: 'Product · JBB Softech',
    text: 'No-code platform that turns business inputs into branded mobile apps, with one-click APK build-and-release per client.',
    tech: ['Flutter', 'Node.js', 'PostgreSQL', 'AWS'],
    from: '#4a2f63',
    to: '#8b62b3',
    glyph: 'APK',
    href: 'https://appifyours.com',
  },
  {
    title: 'MyList4U', img: 'restaurant',
    tag: 'Product · JBB Softech',
    text: 'Contactless QR menu SaaS with tenant-isolated data and live SSE admin notifications for orders and menu activity.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'SSE'],
    from: '#6b2c2c',
    to: '#b5564f',
    glyph: 'QR',
    href: 'https://mylist4u.com',
    logo: '/logos/mylist4u.webp',
  },
  {
    title: 'Breast Cancer Detection AI', img: 'doctor',
    tag: 'Government · Tamil Nadu',
    text: 'AI-enabled screening from ultrasound images covering case intake to automated reports, with a concurrent batch scan-upload pipeline.',
    tech: ['React', 'Django', 'PostgreSQL', 'AWS EC2'],
    from: '#7a2a52',
    to: '#c25a8d',
    glyph: 'AI',
    href: 'https://tancas.co.in',
    logo: '/logos/tancas.webp',
  },
  {
    title: 'Full-Stack E-Commerce', img: 'shopping',
    tag: 'Freelance · Chennai client',
    text: 'Flutter Android app, React admin panel and Node backend on a 24-table PostgreSQL schema with Razorpay, FCM push and ZeptoMail.',
    tech: ['Flutter', 'React', 'Razorpay', 'FCM', 'AWS'],
    from: '#2f5a3c',
    to: '#5fa57a',
    glyph: 'EC',
  },
  {
    title: 'Enterprise HRMS', img: 'openOffice',
    tag: 'Independent · ERP/CRM foundation',
    text: 'Modular HRMS that scales into a full ERP/CRM suite. Microsoft Entra ID SSO with Graph-based provisioning, 5-tier RBAC and automated SharePoint folders per employee.',
    tech: ['React 19', 'Vite', 'Entra ID', 'Graph API', 'PostgreSQL', 'Docker'],
    from: '#17492f',
    to: '#2f7a52',
    glyph: 'HR',
  },
  {
    title: 'AWS Control Platform', img: 'servers',
    tag: 'Independent · Cloud tooling',
    text: 'One dashboard for many AWS accounts: EC2 start/stop/reboot, per-account Cost Explorer billing, AES-256-GCM encrypted keys and timezone-aware instance scheduling.',
    tech: ['React', 'Node.js', 'AWS SDK', 'PostgreSQL', 'AES-256-GCM'],
    from: '#1f4e5f',
    to: '#3b8aa6',
    glyph: 'AWS',
  },
]

export const certifications = [
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', img: 'globe', file: '/certificates/AWS.pdf', text: 'Foundational knowledge of AWS cloud concepts, core services, security, pricing and architecture.', skills: ['EC2 & S3', 'IAM', 'Cost Explorer', 'Cloud security'] },
  { title: 'The Joy of Computing Using Python', issuer: 'NPTEL', img: 'codeDark', file: '/certificates/Nptel.pdf', text: 'Problem solving and computational thinking with Python, from data structures to simulations.', skills: ['Python', 'Algorithms', 'Data handling'] },
  { title: '.NET with SQL', issuer: 'VAC', img: 'code', file: '/certificates/VAC.pdf', text: 'Building data-driven applications with C#, the .NET platform and relational SQL databases.', skills: ['C#', '.NET', 'SQL Server', 'CRUD apps'] },
  { title: 'Power BI', issuer: 'Data Analytics', img: 'analytics', file: '/certificates/BI.pdf', text: 'Turning raw data into interactive reports and dashboards for business decisions.', skills: ['DAX', 'Data modelling', 'Dashboards'] },
]

export const education = [
  {
    degree: 'B.Tech, Computer Science & Engineering',
    img: 'campus',
    logo: '/logos/pmu.webp',
    href: 'https://www.pmu.edu/',
    school: 'Periyar Maniammai Institute of Science & Technology',
    period: '2020 – 2024',
    grade: 'CGPA 8.46',
    points: ['Bachelor of Technology', 'Computer Science & Engineering', 'Graduated in 2024'],
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    img: 'classroom',
    logo: '/logos/newbharath.webp',
    round: true,
    href: 'https://www.google.com/search?q=New+Bharath+Matriculation+Higher+Secondary+School',
    school: 'New Bharath Matriculation Higher Secondary School',
    period: '2019 – 2020',
    grade: '66.8%',
    points: ['Higher Secondary Certificate', 'Completed in 2020', 'Gateway to engineering'],
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    img: 'books',
    logo: '/logos/rcfatima.webp',
    round: true,
    href: 'https://www.google.com/search?q=R.C.+Fatima+Matriculation+Higher+Secondary+School',
    school: 'R.C. Fatima Matriculation Higher Secondary School',
    period: '2017 – 2018',
    grade: '86.4%',
    points: ['Secondary School Leaving Certificate', 'Completed in 2018', 'Scored 86.4%'],
  },
]

/** Logos for the scrolling strip and footer. Items without a logo render as a text mark. */
/** Logos for the scrolling strips, oldest first. */
export const partners = {
  work: [
    { name: 'AI Lab Technologies (2024)', logo: '/logos/ailab.webp', href: 'https://www.ailabtech.com.sg/' },
    { name: 'JBB Softech (2025 – 2026)', logo: '/logos/jbb-mark.webp', href: 'https://jbbsoftech-8b467.web.app/' },
    { name: 'QuanticTech Analysis (2026 – now)', logo: '/logos/quantic.webp', href: 'https://quantictech.ai/' },
  ],
  study: [
    { name: 'R.C. Fatima Matriculation HSS (2017 – 2018)', logo: '/logos/rcfatima.webp', round: true, href: 'https://www.google.com/search?q=R.C.+Fatima+Matriculation+Higher+Secondary+School' },
    { name: 'New Bharath Matriculation HSS (2019 – 2020)', logo: '/logos/newbharath.webp', round: true, href: 'https://www.google.com/search?q=New+Bharath+Matriculation+Higher+Secondary+School' },
    { name: 'Periyar Maniammai Institute (2020 – 2024)', logo: '/logos/pmu.webp', href: 'https://www.pmu.edu/' },
  ],
}

/** Services offered — shown on the arc. */
export const serviceOffers = [
  { title: 'Website Development', img: 'laptopDesk', icon: 'web', text: 'Fast, responsive business and portfolio sites that look sharp on every screen.', tags: ['React', 'Tailwind', 'SEO-ready'] },
  { title: 'Web Application', img: 'dashboard', icon: 'app', text: 'Dashboards, portals and SaaS products with secure auth and clean admin tools.', tags: ['Node.js', 'PostgreSQL', 'REST APIs'] },
  { title: 'Custom Solution', img: 'deskWork', icon: 'custom', text: 'Software shaped around your workflow when off-the-shelf tools do not fit.', tags: ['Planning', 'Build', 'Support'] },
  { title: 'ERP Systems', img: 'openOffice', icon: 'erp', text: 'Sales, purchase, vendor and estimation modules that streamline operations.', tags: ['Modules', 'Roles', 'Reports'] },
  { title: 'Mobile Application', img: 'phone', icon: 'mobile', text: 'Flutter apps with push notifications, payments and one-click release builds.', tags: ['Flutter', 'FCM', 'Razorpay'] },
  { title: 'Cloud & DevOps', img: 'servers', icon: 'cloud', text: 'AWS deployments, Docker setups, scheduled jobs and cost-aware infrastructure.', tags: ['AWS', 'Docker', 'CI'] },
  { title: 'API & Integrations', img: 'network', icon: 'api', text: 'Reliable APIs and third-party integrations: payments, mail, SSO and storage.', tags: ['REST', 'Entra ID', 'Webhooks'] },
  { title: 'AI & Automation', img: 'robot', icon: 'ai', text: 'Document extraction and workflow automation that removes manual re-entry.', tags: ['Azure AI', 'Python', 'Pipelines'] },
]
