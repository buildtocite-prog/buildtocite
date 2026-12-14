export type CareerCategory = 'tech_digital' | 'core_industrial';

export interface CareerResource {
  title: string;
  provider: string;
  url: string;
  isFree: boolean;
}

export interface RoadmapStage {
  stage: string;
  duration: string;
  focus: string;
  skills: string[];
  deliverable: string;
}

export interface CareerRoadmap {
  id: string;
  trackCode: string;
  category: CareerCategory;
  title: string;
  tagline: string;
  banner: string;
  salaryRangeInr: string;
  demandGrowth: string;
  roles: string[];
  coreSkills: string[];
  atsKeywords: string[];
  stages: RoadmapStage[];
  freeCourses: CareerResource[];
  freeResources: CareerResource[];
}

interface RoleSeed {
  id: string;
  category: CareerCategory;
  title: string;
  tagline: string;
  banner: string;
  salary: string;
  growth: string;
  roles: string[];
  skills: string[];
  keywords: string[];
  courseTitle: string;
  courseProvider: string;
  courseUrl: string;
}

const ROLE_SEEDS: RoleSeed[] = [
  // 1–10: Tech, Data & Digital Engineering
  {
    id: 'ai-ml-engineer',
    category: 'tech_digital',
    title: 'AI / Machine Learning Engineer',
    tagline: 'Builds and deploys machine learning, LLM, and agentic AI models across tech, fintech, and enterprise products.',
    salary: '₹8 LPA – ₹36 LPA',
    growth: '+42% YoY Demand',
    roles: ['AI / ML Engineer', 'LLM & Agentic AI Engineer', 'Applied Scientist'],
    skills: ['PyTorch', 'Transformers / LoRA', 'GraphRAG', 'vLLM / ONNX', 'FastAPI', 'Docker'],
    keywords: ['PyTorch', 'LLM Fine-Tuning', 'RAG Architecture', 'Model Quantization', 'MLOps', 'REST API Deployment'],
    courseTitle: 'Machine Learning & Deep Learning Specialization',
    courseProvider: 'DeepLearning.AI / Hugging Face NLP Course',
    courseUrl: 'https://huggingface.co/learn/nlp-course',
  },
  {
    id: 'data-scientist',
    category: 'tech_digital',
    title: 'Data Scientist',
    tagline: 'Analyzes complex datasets and builds predictive, causal, and statistical models to guide business decisions.',
    salary: '₹7.5 LPA – ₹30 LPA',
    growth: '+34% YoY Demand',
    roles: ['Data Scientist', 'Quantitative Analyst', 'Decision Scientist'],
    skills: ['Python', 'SQL', 'Scikit-Learn / XGBoost', 'Causal Inference', 'A/B Testing', 'SHAP'],
    keywords: ['Predictive Modeling', 'Hypothesis Testing', 'Feature Engineering', 'XGBoost', 'Bayesian Statistics', 'SQL Analytics'],
    courseTitle: 'Foundations of Data Science & Statistical Learning',
    courseProvider: 'Kaggle Learn & Stanford Online',
    courseUrl: 'https://www.kaggle.com/learn',
  },
  {
    id: 'data-engineer',
    category: 'tech_digital',
    title: 'Data Engineer',
    tagline: 'Designs high-throughput data pipelines, lakehouses, and streaming warehouses for analytics and AI.',
    salary: '₹7 LPA – ₹28 LPA',
    growth: '+36% YoY Demand',
    roles: ['Data Engineer', 'Analytics Engineer', 'Big Data Architect'],
    skills: ['Apache Spark', 'Kafka', 'Airflow / dbt', 'Snowflake / ClickHouse', 'Python', 'SQL'],
    keywords: ['ETL / ELT Pipelines', 'Apache Spark', 'Apache Kafka', 'Data Warehousing', 'dbt', 'Data Modeling'],
    courseTitle: 'Data Engineering Zoomcamp (Spark, Kafka, dbt)',
    courseProvider: 'DataTalks.Club (Open Source)',
    courseUrl: 'https://github.com/DataTalksClub/data-engineering-zoomcamp',
  },
  {
    id: 'software-engineer',
    category: 'tech_digital',
    title: 'Software Engineer (Full Stack / Backend / Frontend)',
    tagline: 'Develops and maintains scalable web applications, distributed APIs, and responsive user-facing software.',
    salary: '₹6 LPA – ₹32 LPA',
    growth: 'Core High-Volume Hiring',
    roles: ['Full Stack Engineer', 'Backend Systems Engineer', 'Frontend Engineer'],
    skills: ['TypeScript', 'React / Next.js', 'Node.js / Go / Java', 'PostgreSQL', 'Redis', 'Docker'],
    keywords: ['REST & GraphQL APIs', 'System Design', 'PostgreSQL Optimization', 'Next.js', 'Microservices', 'Unit & Integration Testing'],
    courseTitle: 'Full Stack Open — Modern Web & TypeScript Engineering',
    courseProvider: 'University of Helsinki',
    courseUrl: 'https://fullstackopen.com/en/',
  },
  {
    id: 'software-architect',
    category: 'tech_digital',
    title: 'Software Architect',
    tagline: 'Designs large-scale distributed system architecture, high availability, and security across engineering teams.',
    salary: '₹22 LPA – ₹55 LPA',
    growth: 'Senior Leadership Track',
    roles: ['Principal Software Architect', 'Solutions Architect', 'Staff Distributed Systems Engineer'],
    skills: ['Distributed Consensus', 'Event-Driven Architecture', 'Domain-Driven Design', 'High Availability', 'Zero-Trust'],
    keywords: ['Distributed Systems', 'Event Sourcing', 'Multi-Region Failover', 'API Governance', 'System Reliability', 'Technical Roadmap'],
    courseTitle: 'Distributed Systems & Architecture Lectures',
    courseProvider: 'MIT 6.5840 OpenCourseWare',
    courseUrl: 'https://pdos.csail.mit.edu/6.824/',
  },
  {
    id: 'cloud-engineer',
    category: 'tech_digital',
    title: 'Cloud Engineer / Cloud Architect',
    tagline: 'Manages multi-region cloud infrastructure, Kubernetes scalability, and IaC deployments on AWS, Azure, or GCP.',
    salary: '₹7.5 LPA – ₹32 LPA',
    growth: '+33% YoY Demand',
    roles: ['Cloud Infrastructure Engineer', 'Cloud Solutions Architect', 'Platform Engineer'],
    skills: ['AWS / Azure / GCP', 'Terraform', 'Kubernetes (EKS/GKE)', 'IAM & VPC Networking', 'FinOps'],
    keywords: ['Terraform IaC', 'Kubernetes Cluster Management', 'AWS VPC & IAM', 'Cloud Security', 'Cost Optimization', 'Multi-Region HA'],
    courseTitle: 'AWS Cloud Practitioner & Solutions Architect Essentials',
    courseProvider: 'AWS Skill Builder (Free Tier)',
    courseUrl: 'https://explore.skillbuilder.aws/',
  },
  {
    id: 'devops-engineer',
    category: 'tech_digital',
    title: 'DevOps Engineer',
    tagline: 'Automates CI/CD pipelines, GitOps releases, container orchestration, and observability to accelerate delivery.',
    salary: '₹7 LPA – ₹28 LPA',
    growth: '+31% YoY Demand',
    roles: ['DevOps Engineer', 'Site Reliability Engineer (SRE)', 'Release Automation Engineer'],
    skills: ['Linux', 'Docker & Kubernetes', 'GitHub Actions / Jenkins', 'ArgoCD', 'Prometheus & Grafana', 'Ansible'],
    keywords: ['CI/CD Automation', 'GitOps', 'Kubernetes', 'OpenTelemetry', 'Infrastructure as Code', 'Incident Response & SRE'],
    courseTitle: 'Introduction to Linux & Kubernetes Fundamentals (LFS101/LFS158)',
    courseProvider: 'The Linux Foundation Training',
    courseUrl: 'https://training.linuxfoundation.org/resources/',
  },
  {
    id: 'cybersecurity-engineer',
    category: 'tech_digital',
    title: 'Cybersecurity Engineer',
    tagline: 'Protects networks, cloud workloads, and applications from breaches, zero-days, and identity threats.',
    salary: '₹7 LPA – ₹30 LPA',
    growth: '+38% YoY Demand',
    roles: ['Application Security Engineer', 'Cloud Security Engineer', 'SOC / Threat Analyst'],
    skills: ['OWASP Top 10', 'Burp Suite', 'SIEM / Wazuh', 'Zero-Trust IAM', 'Network Forensics', 'DevSecOps'],
    keywords: ['Vulnerability Assessment', 'Penetration Testing', 'SIEM & Incident Response', 'Zero-Trust Architecture', 'MITRE ATT&CK', 'ISO 27001'],
    courseTitle: 'Cisco Ethical Hacker & Cybersecurity Defense Path',
    courseProvider: 'Cisco Networking Academy',
    courseUrl: 'https://www.netacad.com/',
  },
  {
    id: 'blockchain-engineer',
    category: 'tech_digital',
    title: 'Blockchain Engineer',
    tagline: 'Builds audited smart contracts, zero-knowledge protocols, and secure distributed ledger infrastructure.',
    salary: '₹8 LPA – ₹34 LPA',
    growth: 'Specialized Web3 & FinTech',
    roles: ['Smart Contract Engineer', 'Protocol & ZK Engineer', 'Web3 Security Auditor'],
    skills: ['Solidity', 'Rust', 'Foundry / Hardhat', 'ZK-SNARKs (Circom)', 'EVM Security', 'IPFS'],
    keywords: ['Solidity Smart Contracts', 'Foundry Testing', 'Gas Optimization', 'Zero-Knowledge Proofs', 'Cryptographic Signatures', 'DeFi Security'],
    courseTitle: 'Cyfrin Updraft — Smart Contract & Security Auditing',
    courseProvider: 'Cyfrin Updraft (Free)',
    courseUrl: 'https://updraft.cyfrin.io/',
  },
  {
    id: 'hardware-vlsi-engineer',
    category: 'tech_digital',
    title: 'Hardware / VLSI Engineer',
    tagline: 'Designs digital ASICs, RTL IP blocks, PCB hardware, and real-time embedded firmware for semiconductor firms.',
    salary: '₹8 LPA – ₹35 LPA',
    growth: '+39% India Semiconductor Boom',
    roles: ['RTL Design & Verification Engineer', 'Embedded Firmware Engineer', 'PCB & Hardware Engineer'],
    skills: ['SystemVerilog / UVM', 'Embedded C / RTOS', 'STM32 / RISC-V', 'AXI4 / PCIe / CAN', 'KiCad / Vivado'],
    keywords: ['RTL Design', 'SystemVerilog UVM', 'Static Timing Analysis', 'Embedded C Firmware', 'FreeRTOS', 'High-Speed PCB Design'],
    courseTitle: 'RISC-V & Open-Source VLSI Physical Design (OpenLane)',
    courseProvider: 'NPTEL & RISC-V International',
    courseUrl: 'https://nptel.ac.in/',
  },

  // 11–20: Core, Energy & Industrial Engineering
  {
    id: 'petroleum-engineer',
    category: 'core_industrial',
    title: 'Petroleum Engineer',
    tagline: 'Plans and optimizes upstream oil and gas exploration, directional drilling, and reservoir production.',
    salary: '₹8 LPA – ₹32 LPA',
    growth: 'PSU & Global Energy Majors',
    roles: ['Reservoir Engineer', 'Drilling & Completions Engineer', 'Production Technologist'],
    skills: ['Reservoir Simulation', 'Well Logging & Petrophysics', 'Drilling Hydraulics', 'Python / MATLAB', 'HSE'],
    keywords: ['Reservoir Engineering', 'Directional Drilling', 'Enhanced Oil Recovery (EOR)', 'Well Testing', 'Petrophysics', 'Process Safety'],
    courseTitle: 'Petroleum Engineering & Reservoir Simulation Fundamentals',
    courseProvider: 'NPTEL IIT Madras / SPE Resources',
    courseUrl: 'https://nptel.ac.in/',
  },
  {
    id: 'mechanical-engineer',
    category: 'core_industrial',
    title: 'Mechanical Engineer',
    tagline: 'Develops machinery, thermal systems, and industrial products across automotive, EV, and manufacturing sectors.',
    salary: '₹5.5 LPA – ₹22 LPA',
    growth: 'EV & Precision Manufacturing',
    roles: ['Mechanical Design Engineer', 'CAE / CFD Thermal Engineer', 'EV Powertrain Packaging Engineer'],
    skills: ['SolidWorks / Creo', 'ANSYS FEA & Fluent CFD', 'GD&T (ASME Y14.5)', 'DFMEA / DFM', 'Thermal Management'],
    keywords: ['3D CAD Modeling', 'ANSYS FEA / CFD', 'GD&T Tolerance Stack-Up', 'EV Battery Thermal Management', 'DFMEA', 'Rapid Prototyping'],
    courseTitle: 'ANSYS Innovation Courses — FEA, CFD & Thermal Simulation',
    courseProvider: 'ANSYS Innovation Space (Free)',
    courseUrl: 'https://courses.ansys.com/',
  },
  {
    id: 'robotics-mechatronics-engineer',
    category: 'core_industrial',
    title: 'Robotics / Mechatronics Engineer',
    tagline: 'Combines mechanics, embedded electronics, and control software for factory automation and autonomous robots.',
    salary: '₹6.5 LPA – ₹26 LPA',
    growth: '+37% Warehouse & Factory Automation',
    roles: ['Robotics Software Engineer (ROS 2)', 'Mechatronics Control Engineer', 'Autonomous AMR Engineer'],
    skills: ['ROS 2', 'C++ / Python', 'SLAM & Nav2', 'STM32 / Motor Control', 'Sensor Fusion (EKF)', 'Gazebo'],
    keywords: ['ROS 2 Navigation', 'LiDAR SLAM', 'Kalman Filter Sensor Fusion', 'Inverse Kinematics', 'BLDC Servo Control', 'C++ Robotics'],
    courseTitle: 'ROS 2 & Autonomous Mobile Robotics Track',
    courseProvider: 'Open Robotics / ETH Zurich ASL',
    courseUrl: 'https://docs.ros.org/en/jazzy/Tutorials.html',
  },
  {
    id: 'manufacturing-process-engineer',
    category: 'core_industrial',
    title: 'Manufacturing / Process Engineer',
    tagline: 'Improves production lines, cycle times, CNC tooling, Lean Six Sigma workflows, and factory OEE efficiency.',
    salary: '₹5.5 LPA – ₹20 LPA',
    growth: 'PLI Make-in-India Expansion',
    roles: ['Manufacturing Process Engineer', 'Industrial & Lean Engineer', 'Smart Factory / Industry 4.0 Engineer'],
    skills: ['Lean Six Sigma', 'Value Stream Mapping', 'CNC & Tooling', 'PLC / SCADA', 'OEE & Root-Cause Analysis'],
    keywords: ['Lean Manufacturing', 'Six Sigma DMAIC', 'Cycle Time Reduction', 'OEE Optimization', 'PFMEA', 'Industry 4.0 IIoT'],
    courseTitle: 'Lean Manufacturing & Industry 4.0 Smart Factory',
    courseProvider: 'NPTEL IIT Kharagpur',
    courseUrl: 'https://nptel.ac.in/',
  },
  {
    id: 'quality-reliability-engineer',
    category: 'core_industrial',
    title: 'Quality / Reliability Engineer',
    tagline: 'Runs reliability testing, statistical process control, and quality systems to keep products defect-free.',
    salary: '₹5.5 LPA – ₹21 LPA',
    growth: 'Automotive, Aerospace & Electronics',
    roles: ['Supplier Quality Engineer (SQE)', 'Product Reliability Engineer', 'NDT & Metrology Lead'],
    skills: ['APQP / PPAP', 'FMEA & 8D Problem Solving', 'SPC & Minitab', 'Weibull Reliability', 'ISO 9001 / IATF 16949'],
    keywords: ['IATF 16949 / ISO 9001', 'Statistical Process Control', '8D Root Cause Analysis', 'PPAP & APQP', 'Weibull Life Testing', 'Non-Destructive Testing'],
    courseTitle: 'Total Quality Management & Reliability Engineering',
    courseProvider: 'NPTEL & ASQ Quality Resources',
    courseUrl: 'https://nptel.ac.in/',
  },
  {
    id: 'electrical-engineer',
    category: 'core_industrial',
    title: 'Electrical Engineer',
    tagline: 'Works on power generation, transmission, smart grids, EV powertrains, and industrial automation controls.',
    salary: '₹6 LPA – ₹24 LPA',
    growth: 'EV, Solar & Grid Modernization',
    roles: ['Power Electronics Engineer', 'EV Drive & BMS Engineer', 'Substation & Protection Engineer'],
    skills: ['MATLAB / Simulink', 'Power Electronics (SiC/GaN)', 'BMS & Motor Drives', 'PLC / SCADA', 'ETAP'],
    keywords: ['Power Electronics', 'EV Battery Management System', 'MATLAB Simulink', 'Substation Protection', 'ETAP Load Flow', 'PLC SCADA Automation'],
    courseTitle: 'MathWorks MATLAB, Simulink & Power Electronics Onramp',
    courseProvider: 'MathWorks Training (Free)',
    courseUrl: 'https://matlabacademy.mathworks.com/',
  },
  {
    id: 'aerospace-engineer',
    category: 'core_industrial',
    title: 'Aerospace Engineer',
    tagline: 'Designs aircraft, UAVs, spacecraft, propulsion, or defense systems for aviation and NewSpace agencies.',
    salary: '₹7 LPA – ₹28 LPA',
    growth: 'India NewSpace & UAV Surge',
    roles: ['Aerodynamics / CFD Engineer', 'UAV Flight Control & Avionics Engineer', 'Propulsion & Structures Engineer'],
    skills: ['ANSYS Fluent / OpenFOAM', 'PX4 / ArduPilot', 'MATLAB Aerospace', 'Composite Structures', 'Flight Mechanics'],
    keywords: ['Computational Fluid Dynamics', 'UAV Flight Dynamics', 'PX4 Avionics', 'Aerospace Composites', 'Propulsion Testing', 'GNC Control'],
    courseTitle: 'Aerospace Flight Mechanics, Propulsion & CFD',
    courseProvider: 'NPTEL IIT Kanpur / IIT Bombay',
    courseUrl: 'https://nptel.ac.in/',
  },
  {
    id: 'chemical-engineer',
    category: 'core_industrial',
    title: 'Chemical Engineer',
    tagline: 'Scales up chemical processes, green hydrogen, materials, and safe production in energy, pharma, and specialty chemicals.',
    salary: '₹6 LPA – ₹25 LPA',
    growth: 'Pharma, Specialty Chem & Green H2',
    roles: ['Process Design Engineer', 'Plant Operations & Safety Engineer', 'Battery & Hydrogen Materials Engineer'],
    skills: ['ASPEN Plus / DWSIM', 'P&ID & HAZOP / LOPA', 'Heat & Mass Transfer', 'Reaction Engineering', 'Process Control'],
    keywords: ['ASPEN Plus Simulation', 'P&ID Development', 'HAZOP & Process Safety', 'Distillation & Separation', 'Scale-Up Engineering', 'Green Hydrogen'],
    courseTitle: 'Chemical Process Simulation with DWSIM & ASPEN Fundamentals',
    courseProvider: 'FOSSEE IIT Bombay (Free)',
    courseUrl: 'https://dwsim.fossee.in/',
  },
  {
    id: 'nuclear-engineer',
    category: 'core_industrial',
    title: 'Nuclear Engineer',
    tagline: 'Supports nuclear power generation, reactor thermal-hydraulics, instrumentation, and radiation safety.',
    salary: '₹8 LPA – ₹26 LPA',
    growth: 'SMR & Clean Baseload Energy',
    roles: ['Reactor Physics & Safety Engineer', 'Nuclear Instrumentation & Control Engineer', 'Radiation Protection Officer'],
    skills: ['Reactor Thermal-Hydraulics', 'Neutronics (OpenMC)', 'Safety-Critical I&C', 'Radiation Shielding', 'Reliability'],
    keywords: ['Reactor Thermal Hydraulics', 'Safety Instrumentation & Control', 'Radiation Shielding', 'Monte Carlo Neutronics', 'Probabilistic Safety Assessment'],
    courseTitle: 'Nuclear Reactor Physics & Thermal Hydraulics',
    courseProvider: 'NPTEL & IAEA Open Learning',
    courseUrl: 'https://nptel.ac.in/',
  },
  {
    id: 'civil-structural-engineer',
    category: 'core_industrial',
    title: 'Civil / Structural Engineer',
    tagline: 'Plans and builds highways, metro rail, bridges, tall buildings, and BIM/GIS-driven urban infrastructure.',
    salary: '₹5.5 LPA – ₹22 LPA',
    growth: 'Metro, Highway & Smart City Infra',
    roles: ['Structural Design Engineer', 'BIM & Digital Twin Coordinator', 'Geotechnical & Highway Engineer'],
    skills: ['ETABS / STAAD.Pro', 'Revit BIM', 'QGIS / Civil 3D', 'IS 456 / IS 1893 Codes', 'Project Estimation'],
    keywords: ['Structural Analysis (ETABS/STAAD)', 'Revit BIM Modeling', 'Seismic Design (IS 1893)', 'GIS Hydrology', 'Geotechnical Engineering', 'Quantity Surveying'],
    courseTitle: 'Structural Engineering, BIM & GIS Infrastructure Design',
    courseProvider: 'NPTEL IIT Madras / Autodesk Education',
    courseUrl: 'https://nptel.ac.in/',
  },
];

export const CAREER_ROADMAPS: CareerRoadmap[] = ROLE_SEEDS.map((r, idx) => ({
  id: r.id,
  trackCode: `ROLE ${String(idx + 1).padStart(2, '0')}`,
  category: r.category,
  title: r.title,
  tagline: r.tagline,
  banner: `/images/careers/.png`,
  salaryRangeInr: r.salary,
  demandGrowth: r.growth,
  roles: r.roles,
  coreSkills: r.skills,
  atsKeywords: r.keywords,
  stages: [
    {
      stage: 'Stage 01 · Core Foundations',
      duration: 'Weeks 1–3',
      focus: `Master fundamental theory, mathematics, and standard toolchains for ${r.title}.`,
      skills: r.skills.slice(0, 3),
      deliverable: `Verified baseline simulation or reference module using ${r.skills[0]}.`,
    },
    {
      stage: 'Stage 02 · Production Engineering & Standards',
      duration: 'Weeks 4–7',
      focus: `Build industry-grade workflows incorporating ${r.skills.slice(2).join(', ')}.`,
      skills: r.skills.slice(2),
      deliverable: `Benchmarked end-to-end system with documented metrics and safety/compliance checks.`,
    },
    {
      stage: 'Stage 03 · Capstone Portfolio & ATS Resume',
      duration: 'Weeks 8–10',
      focus: `Package quantified results into an ATS-optimized LaTeX resume and technical case study.`,
      skills: r.keywords.slice(0, 4),
      deliverable: `ATS-scored resume targeting ${r.roles[0]} roles with quantified impact bullets.`,
    },
  ],
  freeResources: [
    {
      title: r.courseTitle,
      provider: r.courseProvider,
      url: r.courseUrl,
      isFree: true,
    },
  ],
  freeCourses: [
    {
      title: r.courseTitle,
      provider: r.courseProvider,
      url: r.courseUrl,
      isFree: true,
    },
  ],
}));


