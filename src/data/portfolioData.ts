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
  twitter: 'https://x.com/gokulavasan',
  location: 'Coimbatore, India',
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
      { label: 'Total Solved', value: '680+' },
      { label: 'Contest Rating', value: '1,942' },
      { label: 'Global Ranking', value: 'Top 4.2%' },
      { label: 'Consistency', value: '350+ Day Streak' },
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
      { label: 'Stars', value: '4 Star ★★★★' },
      { label: 'Division', value: 'Div 1' },
      { label: 'Contests Played', value: '38' },
    ],
    profileUrl: 'https://codechef.com',
    badge: '4 Star',
  },
  {
    id: 'codeforces',
    name: 'CodeForces',
    label: 'Rank',
    value: 'Expert (1,648)',
    highlight: 'Peak 1,648',
    description: 'Active participant in rated Div 2 rounds with emphasis on speed, clean implementation, and algorithmic robustness.',
    stats: [
      { label: 'Max Rating', value: '1,648' },
      { label: 'Current Rank', value: 'Expert' },
      { label: 'Rounds', value: '46+' },
      { label: 'Solved Problems', value: '320+' },
    ],
    profileUrl: 'https://codeforces.com',
    badge: 'Expert',
  },
  {
    id: 'gfg',
    name: 'GFG',
    label: 'Score',
    value: '1,420+ pts',
    highlight: 'Institute Rank #1',
    description: 'Ranked #1 at Coimbatore Institute of Technology (CIT) portal with extensive contributions to algorithm explanations and problem solving.',
    stats: [
      { label: 'Coding Score', value: '1,420+' },
      { label: 'Campus Rank', value: '#1 at CIT' },
      { label: 'Articles & Solutions', value: '18+' },
      { label: 'Problems Solved', value: '450+' },
    ],
    profileUrl: 'https://geeksforgeeks.org',
    badge: 'Campus #1',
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
  institution: 'Coimbatore Institute of Technology (CIT)',
  degree: 'Bachelor of Engineering in Computer Science and Engineering',
  period: '2023 - 2027',
  gpa: '9.1 / 10.0 CGPA',
  location: 'Coimbatore, Tamil Nadu',
  focus: [
    'Advanced Data Structures & Algorithms',
    'Database Management Systems & Distributed Databases',
    'Machine Learning & Deep Neural Architectures',
    'Operating Systems & Concurrent Programming',
    'Cloud Computing & Microservice Systems',
  ],
};

export const projectsData: ProjectItem[] = [
  {
    id: 'pulse-analytics',
    title: 'PulseAnalytics: Real-Time Stream Intelligence',
    category: 'data-science',
    categoryLabel: 'Data Science & Streaming',
    tagline: 'High-throughput stream engine calculating predictive latency models on live event logs.',
    description:
      'Engineered a distributed telemetry aggregator handling millions of socket events per minute with automated drift detection and sub-50ms analytics rendering.',
    impactMetric: 'Sub-50ms query latency over 10M records',
    technologies: ['Python', 'FastAPI', 'Apache Kafka', 'ClickHouse', 'React', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/gokulav02/pulse-analytics',
    demoUrl: 'https://pulse-analytics-demo.dev',
    highlights: [
      'Achieved 12,000 requests/sec throughput under distributed load testing.',
      'Custom time-series downsampling algorithm saving 40% cold-storage footprint.',
    ],
  },
  {
    id: 'algoverse',
    title: 'Algoverse: Containerized Code Execution Sandbox',
    category: 'systems',
    categoryLabel: 'Systems & Full-Stack',
    tagline: 'Zero-trust distributed online code execution platform with sub-second sandbox lifecycle.',
    description:
      'Architected an isolated container execution microservice supporting Python, C++, and Go with memory throttling, CPU quotas, and real-time execution streaming.',
    impactMetric: 'Zero-leak sandbox recycling in <75ms',
    technologies: ['TypeScript', 'Go', 'Docker', 'Node.js', 'WebSockets', 'Redis', 'Tailwind CSS'],
    githubUrl: 'https://github.com/gokulav02/algoverse-sandbox',
    demoUrl: 'https://algoverse.dev',
    highlights: [
      'Restricted seccomp-bpf system calls preventing unauthorized kernel socket access.',
      'Interactive visual step-debugger rendering AST execution tree in real-time.',
    ],
  },
  {
    id: 'neuromed',
    title: 'NeuroMed: Multimodal Clinical Diagnostic Pipeline',
    category: 'data-science',
    categoryLabel: 'Deep Learning & Healthcare',
    tagline: 'Dual-branch transformer fusing radiological chest scans with longitudinal tabular EHR data.',
    description:
      'Implemented an early-stage pneumonia and cardiomegaly triage model utilizing Vision Transformers (ViT) alongside gradient-boosted tabular encoders.',
    impactMetric: '94.6% ROC-AUC on validation dataset',
    technologies: ['PyTorch', 'Hugging Face', 'TorchVision', 'Scikit-Learn', 'FastAPI', 'React'],
    githubUrl: 'https://github.com/gokulav02/neuromed-ai',
    highlights: [
      'Utilized Grad-CAM attention overlays providing interpretable heatmaps for medical practitioners.',
      'Quantized PyTorch weights with ONNX runtime for sub-100ms inference on CPU instances.',
    ],
  },
  {
    id: 'cit-campus-connect',
    title: 'CIT CampusConnect: Academic Portal & Research Hub',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Web',
    tagline: 'Campus-wide academic collaboration platform serving engineering students and faculty.',
    description:
      'Engineered an enterprise-grade university portal featuring peer resource sharing, real-time lab equipment bookings, and automated timetable scheduling.',
    impactMetric: '4,000+ active student users across 8 departments',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    githubUrl: 'https://github.com/gokulav02/cit-campus-connect',
    demoUrl: 'https://cit-campusconnect.edu',
    highlights: [
      'Role-based access control (RBAC) with fine-grained faculty moderation.',
      'Reduced peer study material search latency from minutes to instant fuzzy indexing.',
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
