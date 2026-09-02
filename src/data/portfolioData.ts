import { PerformanceMetric, ExperienceItem, ProjectItem, EducationItem } from '../types';

export const portfolioConfig = {
  name: 'gokulavasan.dev',
  fullName: 'Gokulavasan',
  title: 'Data Science Intern & Full-Stack Developer',
  headline: 'Building the future of data & web.',
  badge: 'Final-year CSE · CIT (2023-2027)',
  bio: 'Data Science Intern & Full-Stack Developer blending analytical rigor with elegant engineering.',
  email: 'gokulav02@gmail.com',
  github: 'https://github.com/gokulav02',
  linkedin: 'https://linkedin.com/in/gokulavasan',
  location: 'Chennai, India',
};

export const performanceMetrics: PerformanceMetric[] = [
  {
    id: 'leetcode',
    name: 'LeetCode',
    label: 'Profile',
    value: 'Knight · 1,940',
    highlight: 'Top 4.2% Globally',
    description: 'Consistent problem solver with extensive focus on advanced graph algorithms, dynamic programming, and data structure optimizations.',
    stats: [
      { label: 'Total Solved', value: '180+' },
      { label: 'Contest Rating', value: '1,942' },
      { label: 'Global Ranking', value: 'Top 14.2%' },
      { label: 'Consistency', value: '50+ Day Streak' },
    ],
    profileUrl: 'https://leetcode.com',
    badge: 'Knight',
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    label: 'Rating',
    value: '4★ (1,842)',
    highlight: 'Division 1 Contestant',
    description: 'Regular competitive programmer in long challenges and Starters rounds, excelling in combinatorics and number theory.',
    stats: [
      { label: 'Rating', value: '1,842' },
      { label: 'Stars', value: '2 Star ★★' },
      { label: 'Division', value: 'Div 4' },
      { label: 'Contests Played', value: '38' },
    ],
    profileUrl: 'https://codechef.com',
    badge: '4 Star',
  },
  {
    id: 'codeforces',
    name: 'CodeForces',
    label: 'Rank',
    value: 'Expert (1,148)',
    highlight: 'Peak 1,648',
    description: 'Active participant in rated Div 4 rounds with emphasis on speed, clean implementation, and algorithmic robustness.',
    stats: [
      { label: 'Max Rating', value: '1,648' },
      { label: 'Current Rank', value: 'Expert' },
      { label: 'Rounds', value: '46+' },
      { label: 'Solved Problems', value: '320+' },
    ],
    profileUrl: 'https://codeforces.com',
    badge: 'Expert',
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'novi-tech',
    period: '2023 - Present',
    company: 'Novi Tech',
    role: 'Data Science Intern & Full-Stack Developer',
    location: 'Hybrid / On-site',
    summary:
      'Spearheaded development of comprehensive data pipelines and robust full-stack applications. Optimized existing architecture to significantly improve data retrieval times and enhance overall system reliability.',
    impactBadge: '+75% User Engagement',
    achievements: [
      'Engineered distributed asynchronous ETL pipelines processing 2.4M+ daily telemetry events with Python and PostgreSQL.',
      'Refactored legacy REST APIs into high-speed FastAPI endpoints with Redis caching, reducing 99th-percentile response times from 340ms to 68ms.',
      'Designed responsive analytical dashboards using React, TypeScript, and Tailwind CSS adopted by 15+ internal operators and external stakeholders.',
      'Implemented automated regression testing suites and CI/CD pipelines, decreasing deployment rollbacks by 85%.',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'Tailwind CSS'],
  },
];

export const educationData: EducationItem = {
  institution: 'Chennai Institute of Technology (CIT)',
  degree: 'Bachelor of Engineering in Computer Science and Engineering',
  period: '2023 - 2027',
  gpa: '8.5 / 10.0 CGPA',
  location: 'Chennai, Tamil Nadu',
  focus: [
    'Advanced Data Structures & Algorithms',
    'Database Management Systems & Distributed Databases',
    'Machine Learning & Deep Neural Architectures',
    'Operating Systems & Concurrent Programming',
    'Cloud Computing & Microservice Systems',
  ],
};

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  tagline: string;
  description: string;
  impactMetric: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  highlights: string[];
}

export const projectsData: ProjectItem[] = [
  {
    id: 'virtual-hid-handheld-core',
    title: 'Virtual HID Handheld Core Engine',
    category: 'systems',
    categoryLabel: 'Embedded Systems & Linux Kernel',
    tagline: 'Zero-hardware virtual gamepad transformation pipeline using Linux evdev & uinput interfaces[cite: 1].',
    description:
      'Engineered an industrial-grade input interception engine written in C99 that converts standard USB keyboards into functional handheld gaming controller interfaces via kernel-level event mapping[cite: 1].',
    impactMetric: 'Sub-millisecond raw scan code interception & virtualization[cite: 1]',
    technologies: ['C99', 'Linux Kernel (evdev/uinput)', 'CMake', 'POSIX Threads', 'Shell'],
    githubUrl: 'https://github.com/Gokulovasan/Virtual-HID-Handheld-Core',
    highlights: [
      'Implemented relative pointer acceleration and dynamic D-Pad mapping without custom microcontroller hardware[cite: 1].',
      'Leveraged C99 and POSIX threads to achieve low-latency input streaming for retro gaming emulators[cite: 1].',
    ],
  },
  {
    id: 'huffman-desktop-app',
    title: 'Huffman Desktop File Compressor',
    category: 'systems',
    categoryLabel: 'Systems & Algorithms',
    tagline: 'Cross-platform desktop compression tool powered by a custom C++ algorithm engine.',
    description:
      'Engineered a desktop compression application utilizing an optimized Huffman coding algorithm core written in C++ with an intuitive desktop user interface.',
    impactMetric: 'Lossless file size reduction using C++ engine',
    technologies: ['C++', 'JavaScript', 'Electron', 'HTML/CSS', 'Node.js'],
    githubUrl: 'https://github.com/Gokulovasan',
    highlights: [
      'Built a low-level file parsing engine using standard C++ for binary tree generation.',
      'Wrapped native executable modules with Electron to deliver an interactive GUI.',
    ],
  },
  {
    id: 'replastix-innovations',
    title: 'RePlastix Innovations: Circular Economy Platform',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Web',
    tagline: 'Sustainability platform tracking plastic waste metrics and recycling analytics.',
    description:
      'Designed a web dashboard allowing users to log, visualize, and analyze plastic waste recycling workflows using dynamic analytical charts.',
    impactMetric: 'Real-time recycling telemetry and interactive reporting',
    technologies: ['Python', 'Flask', 'SQLAlchemy', 'Chart.js', 'JavaScript', 'HTML5/CSS3'],
    githubUrl: 'https://github.com/Gokulovasan',
    highlights: [
      'Implemented relational schema mappings and transactional workflows in SQLAlchemy.',
      'Integrated interactive visual reporting dashboards powered by Chart.js.',
    ],
  },
  {
    id: 'ai-resume-analyzer',
    title: 'Agentic Resume Analyzer & Evaluator',
    category: 'data-science',
    categoryLabel: 'AI & Data Science',
    tagline: 'Automated candidate screening tool leveraging Google Gemini API and structured validation.',
    description:
      'Developed an intelligent candidate resume evaluator that parses document content, extracts structured entities, and scores relevance against job descriptions.',
    impactMetric: 'Structured JSON validation with sub-second feedback',
    technologies: ['Python', 'Streamlit', 'Google Gemini API', 'Pydantic', 'LangChain'],
    githubUrl: 'https://github.com/Gokulovasan',
    highlights: [
      'Utilized Pydantic schemas to enforce structured JSON responses from Gemini LLM calls.',
      'Designed an interactive Streamlit workspace for immediate document feedback.',
    ],
  },
];
export const technicalSkills = [
  {
    category: 'Programming Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'C++', 'SQL', 'Go'],
  },
  {
    category: 'Data Science & Machine Learning',
    items: ['PyTorch', 'Pandas', 'NumPy', 'Scikit-Learn', 'Apache Kafka', 'OpenCV', 'Hugging Face'],
  },
  {
    category: 'Full-Stack Web Development',
    items: ['React 19', 'Next.js', 'FastAPI', 'Node.js', 'Express', 'Tailwind CSS', 'WebSockets', 'REST APIs'],
  },
  {
    category: 'Databases & Infrastructure',
    items: ['PostgreSQL', 'Redis', 'ClickHouse', 'Docker', 'Git', 'Linux / Bash', 'CI/CD Pipelines'],
  },
];
export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  description?: string;
  skills: string[];
}

export const certificationsData: CertificationItem[] = [
  {
    id: 'ibm-virtual-agents',
    title: 'IBM TechXchange Dev: Virtual Agents',
    issuer: 'IBM',
    issueDate: 'Jan 2025 – Feb 2025',
    description: 'Built and configured autonomous conversational virtual agents during the IBM TechXchange Dev Day workspace.',
    skills: ['IBM Watson', 'Virtual Agents', 'NLP', 'Conversational AI'],
  },
  {
    id: 'cisco-ccna',
    title: 'Cisco Certified Network Associate (CCNA 1, 2, 3)',
    issuer: 'Cisco Networking Academy',
    issueDate: '2023 – Present',
    description: 'Comprehensive mastery in enterprise networking, IP routing, switching, subnets, security fundamentals, and network automation.',
    skills: ['CCNA 1', 'CCNA 2', 'CCNA 3', 'Routing & Switching', 'TCP/IP Network Security'],
  },
  {
    id: 'oracle-foundations-associate',
    title: 'Oracle Certified Foundations Associate',
    issuer: 'Oracle',
    issueDate: 'Jan 2024 – Jan 2025',
    description: 'Demonstrated foundational knowledge of cloud concepts, core OCI architecture, databases, and security compliance.',
    skills: ['Oracle Cloud Infrastructure', 'Cloud Security', 'Database Management'],
  },
  {
    id: 'oci-sunbird-ed-specialty',
    title: 'Oracle Cloud Infrastructure for Sunbird Ed Specialty',
    issuer: 'Oracle',
    issueDate: 'Jan 2024 – May 2024',
    description: 'Specialized certification focused on deploying and optimizing Sunbird Ed architecture on Oracle Cloud Infrastructure.',
    skills: ['OCI Infrastructure', 'Cloud Architecture', 'DevOps Engine'],
  },
  {
    id: 'aicte-industrial-automation',
    title: 'Industrial Automation Virtual Internship',
    issuer: 'AICTE',
    issueDate: 'May 2024',
    description: 'Virtual industrial automation program covering low-level embedded controllers, telemetry systems, and automated workflows.',
    skills: ['Industrial Automation', 'Embedded Systems', 'Process Control'],
  },
];
