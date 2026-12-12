export interface FreeResource {
  title: string;
  provider: string;
  cost: string;
  url: string;
  focus: string;
}

export interface CareerRoadmap {
  id: string;
  trackCode: string;
  title: string;
  tagline: string;
  roles: string[];
  whyGrowing: string;
  coreSkills: string[];
  matchedStream: string;
  matchedStreamLabel: string;
  sampleKeywords: string[];
  stages: {
    step: string;
    duration: string;
    title: string;
    deliverable: string;
  }[];
  freeResources: FreeResource[];
}

export const CAREER_ROADMAPS: CareerRoadmap[] = [
  {
    id: 'ai-ml-data',
    trackCode: 'TRACK 01',
    title: 'AI, Machine Learning & Agentic Data Systems',
    tagline: 'Move from notebook tutorials to production RAG pipelines, Edge-AI models, and autonomous workflows.',
    roles: [
      'AI / Machine Learning Engineer',
      'Agentic AI & LLM Developer',
      'Data Scientist',
      'Data & BI Analyst',
    ],
    whyGrowing:
      'Enterprises across India and global markets are automating workflows with multi-agent LLM systems, retrieval-augmented generation (RAG), and predictive telemetry.',
    coreSkills: ['Python', 'SQL', 'PyTorch / TensorFlow', 'LLMs & RAG', 'Vector DBs', 'Docker & Cloud Deployment'],
    matchedStream: 'CS_IT',
    matchedStreamLabel: 'CS & IT Blueprints',
    sampleKeywords: ['Python', 'RAG', 'LLM', 'TensorFlow', 'SQL', 'Quantization', 'Classification', 'Transformer'],
    stages: [
      {
        step: 'Stage 01',
        duration: 'Weeks 1–3',
        title: 'Foundations: Python, SQL & Classical ML',
        deliverable: 'Clean exploratory data pipeline with SQL aggregations and baseline Scikit-Learn evaluation.',
      },
      {
        step: 'Stage 02',
        duration: 'Weeks 4–7',
        title: 'Deep Learning, Embeddings & RAG Architecture',
        deliverable: 'Build a hybrid BM25 + dense vector retrieval pipeline with hallucination guardrails.',
      },
      {
        step: 'Stage 03',
        duration: 'Weeks 8–11',
        title: 'Proof-of-Work: BuildToCite Capstone + Benchmark',
        deliverable: 'Complete a BuildToCite AI/ML blueprint with ablation tables and an IEEE paper draft.',
      },
      {
        step: 'Stage 04',
        duration: 'Weeks 12–14',
        title: 'API Packaging, Containerization & ATS Resume',
        deliverable: 'Deploy FastAPI inference endpoint in Docker and publish quantified latency/accuracy metrics.',
      },
    ],
    freeResources: [
      {
        title: 'Practical Deep Learning & LLM Course',
        provider: 'Hugging Face Learn',
        cost: '100% Free',
        url: 'https://huggingface.co/learn',
        focus: 'Transformers, Agents, Fine-tuning & RAG',
      },
      {
        title: 'Intro to Machine Learning, SQL & GenAI',
        provider: 'Kaggle Learn',
        cost: 'Free + Certificates',
        url: 'https://www.kaggle.com/learn',
        focus: 'Hands-on Python, Pandas, Feature Engineering',
      },
      {
        title: 'NPTEL Data Science & Deep Learning Tracks',
        provider: 'NPTEL / SWAYAM (IIT Madras)',
        cost: 'Free Audit',
        url: 'https://nptel.ac.in',
        focus: 'Mathematical foundations & academic credit',
      },
    ],
  },
  {
    id: 'cloud-cybersecurity',
    trackCode: 'TRACK 02',
    title: 'Cloud Computing, DevOps & Cybersecurity',
    tagline: 'Architect resilient cloud-native clusters, zero-trust networks, and automated threat detection.',
    roles: [
      'Cloud Solutions Architect',
      'DevOps / Platform Engineer',
      'Cybersecurity / SOC Analyst',
      'Network Security Engineer',
    ],
    whyGrowing:
      'Rapid cloud migration, Kubernetes adoption, and rising enterprise cyber threats make infrastructure security and automated CI/CD critical priorities.',
    coreSkills: ['Linux Administration', 'AWS / Azure / GCP', 'Docker & Kubernetes', 'Cisco Routing & VLANs', 'SIEM & Incident Response', 'Zero-Trust IAM'],
    matchedStream: 'CS_IT',
    matchedStreamLabel: 'CS & IT + Networking Blueprints',
    sampleKeywords: ['Kubernetes', 'Docker', 'Zero-Trust', 'Security', 'Cloud', 'Network', 'Intrusion', 'Linux'],
    stages: [
      {
        step: 'Stage 01',
        duration: 'Weeks 1–3',
        title: 'Linux Internals, Networking & Packet Analysis',
        deliverable: 'Configure VLANs, OSPF routing, ACL firewalls, and Wireshark packet inspection labs.',
      },
      {
        step: 'Stage 02',
        duration: 'Weeks 4–7',
        title: 'Containers, Kubernetes & Infrastructure-as-Code',
        deliverable: 'Deploy multi-service workloads on Docker/Kubernetes with automated CI/CD pipelines.',
      },
      {
        step: 'Stage 03',
        duration: 'Weeks 8–11',
        title: 'Proof-of-Work: Security / Cloud Blueprint',
        deliverable: 'Implement an intrusion detection, zero-trust, or cloud telemetry blueprint from BuildToCite.',
      },
      {
        step: 'Stage 04',
        duration: 'Weeks 12–14',
        title: 'Threat Modeling & Cloud Certification Prep',
        deliverable: 'Document incident-response runbooks and complete free Linux Foundation & Cisco badges.',
      },
    ],
    freeResources: [
      {
        title: 'Introduction to Linux (LFS101) & Kubernetes (LFS158)',
        provider: 'The Linux Foundation',
        cost: 'Free + Verified Badge',
        url: 'https://training.linuxfoundation.org/resources/?_sft_content_type=free-course',
        focus: 'Enterprise Linux CLI, Containers & K8s',
      },
      {
        title: 'Networking Essentials & Cybersecurity Pathway',
        provider: 'Cisco Networking Academy',
        cost: 'Free + Digital Badges',
        url: 'https://www.netacad.com',
        focus: 'Routing, Switching, Packet Tracer & Cyber Defense',
      },
      {
        title: 'AWS Educate Cloud Foundations & Security',
        provider: 'Amazon Web Services',
        cost: 'Free Cloud Labs',
        url: 'https://aws.amazon.com/education/awseducate/',
        focus: 'IAM, VPC, EC2, S3 & Serverless',
      },
    ],
  },
  {
    id: 'healthcare-healthtech',
    trackCode: 'TRACK 03',
    title: 'Healthcare, Biomedical & Telemedicine Tech',
    tagline: 'Bridge clinical care and engineering with wearable diagnostics, medical imaging AI, and hospital analytics.',
    roles: [
      'Health-Tech & Biomedical Engineer',
      'Clinical Data & Telemedicine Analyst',
      'Medical IoT Firmware Developer',
      'Healthcare Operations & Informatics Specialist',
    ],
    whyGrowing:
      'Aging populations, preventive wellness tracking, and India’s digital health mission are accelerating demand for clinical telemetry and diagnostic tech.',
    coreSkills: ['Biomedical Signal Processing (ECG/PPG)', 'Wearable Sensors & Microfluidics', 'Medical Image Segmentation', 'HL7/FHIR Health Data', 'HIPAA / Data Privacy'],
    matchedStream: 'CHEM_BIO_TEXTILE',
    matchedStreamLabel: 'Bio, Chem & Medical Blueprints',
    sampleKeywords: ['Biomedical', 'Microfluidics', 'Wearable', 'Diagnostic', 'Biosensor', 'Health', 'ECG', 'Medical'],
    stages: [
      {
        step: 'Stage 01',
        duration: 'Weeks 1–3',
        title: 'Physiological Signals & Clinical Workflows',
        deliverable: 'Acquire and filter clean ECG/PPG or biosensor waveforms with noise-rejection metrics.',
      },
      {
        step: 'Stage 02',
        duration: 'Weeks 4–7',
        title: 'Diagnostic Classification & Telemetry Dashboard',
        deliverable: 'Build a real-time vitals anomaly detector or microfluidic assay readout prototype.',
      },
      {
        step: 'Stage 03',
        duration: 'Weeks 8–11',
        title: 'Proof-of-Work: BuildToCite Bio/Health Blueprint',
        deliverable: 'Validate sensitivity, specificity, and latency across benchmark datasets or lab trials.',
      },
      {
        step: 'Stage 04',
        duration: 'Weeks 12–14',
        title: 'Clinical Safety Framing & IEEE EMBC Draft',
        deliverable: 'Prepare regulatory/ethics summary and IEEE-formatted experimental report.',
      },
    ],
    freeResources: [
      {
        title: 'Signal Processing & Machine Learning Onramps',
        provider: 'MathWorks Training',
        cost: 'Free + Certificate',
        url: 'https://matlabacademy.mathworks.com',
        focus: 'Biomedical filtering, FFT & feature extraction',
      },
      {
        title: 'Digital Health & Telemedicine Fundamentals',
        provider: 'WHO / OpenWHO',
        cost: 'Free + Certificate',
        url: 'https://openwho.org',
        focus: 'Global health systems, clinical informatics & triage',
      },
      {
        title: 'NPTEL Biomedical Signal & Instrumentation Courses',
        provider: 'NPTEL / SWAYAM',
        cost: 'Free Audit',
        url: 'https://nptel.ac.in',
        focus: 'Medical devices, biosensors & imaging',
      },
    ],
  },
  {
    id: 'renewable-manufacturing',
    trackCode: 'TRACK 04',
    title: 'Renewable Energy, EV & Smart Manufacturing',
    tagline: 'Engineer solar/wind microgrids, EV powertrains, predictive maintenance, and Industry 4.0 robotics.',
    roles: [
      'Renewable Energy / Microgrid Engineer',
      'Embedded & EV Powertrain Engineer',
      'Robotics & Industrial Automation Engineer',
      'Supply Chain & Smart Manufacturing Analyst',
    ],
    whyGrowing:
      'Clean-energy grid expansion, EV adoption, and PLI-backed smart manufacturing hubs across India require engineers fluent in both hardware and telemetry.',
    coreSkills: ['Embedded C / STM32 / ESP32', 'MPPT Solar & BMS Control', 'FOC Motor Control & CAN Bus', 'MATLAB / Simulink', 'Predictive Maintenance & IIoT'],
    matchedStream: 'ECE_EEE',
    matchedStreamLabel: 'ECE/EEE & Mech/Aero Blueprints',
    sampleKeywords: ['ESP32', 'STM32', 'Solar', 'MPPT', 'Battery', 'EV', 'Motor', 'Robotics', 'Grid'],
    stages: [
      {
        step: 'Stage 01',
        duration: 'Weeks 1–3',
        title: 'Embedded Firmware, Protocols & Power Electronics',
        deliverable: 'Implement deterministic UART/SPI/CAN drivers and closed-loop PID/MPPT simulation.',
      },
      {
        step: 'Stage 02',
        duration: 'Weeks 4–7',
        title: 'Hardware-in-the-Loop & Edge Telemetry',
        deliverable: 'Log real-time voltage, current, vibration, or kinematic telemetry from physical sensors.',
      },
      {
        step: 'Stage 03',
        duration: 'Weeks 8–11',
        title: 'Proof-of-Work: BuildToCite ECE/Mech Capstone',
        deliverable: 'Complete a physical or Simulink hardware benchmark (efficiency %, latency ms, RMSE).',
      },
      {
        step: 'Stage 04',
        duration: 'Weeks 12–14',
        title: 'BOM Cost Optimization & Core Engineering Resume',
        deliverable: 'Document INR bill of materials, PCB/wiring architecture, and quantified test results.',
      },
    ],
    freeResources: [
      {
        title: 'Simulink, Power Electronics & Control Design Onramps',
        provider: 'MathWorks Training',
        cost: 'Free + Certificate',
        url: 'https://matlabacademy.mathworks.com',
        focus: 'EV battery modeling, MPPT & motor control',
      },
      {
        title: '5G Primer & Wireless Edge Connectivity',
        provider: 'Qualcomm Academy',
        cost: 'Free + Certificate',
        url: 'https://academy.qualcomm.com',
        focus: 'Industrial IoT connectivity & cellular edge',
      },
      {
        title: 'NPTEL Electric Vehicles & Renewable Energy Systems',
        provider: 'NPTEL / SWAYAM (IITs)',
        cost: 'Free Audit',
        url: 'https://nptel.ac.in',
        focus: 'Grid integration, BMS & industrial automation',
      },
    ],
  },
  {
    id: 'product-software-growth',
    trackCode: 'TRACK 05',
    title: 'Product Software Engineering & AI-Driven Growth',
    tagline: 'Ship full-stack AI web applications, SaaS platforms, and data-backed digital growth engines.',
    roles: [
      'Full-Stack / Product Software Engineer',
      'AI-Integrated Web & App Developer',
      'Performance & Growth Marketing Analyst',
      'Technical Product Analyst',
    ],
    whyGrowing:
      'Startups and global product teams prioritize builders who can ship end-to-end TypeScript/Next.js apps with AI copilots and measure funnel conversion.',
    coreSkills: ['TypeScript & Next.js / React', 'PostgreSQL & Supabase', 'REST/GraphQL APIs', 'Technical SEO & Analytics', 'A/B Funnel Experimentation'],
    matchedStream: 'CS_IT',
    matchedStreamLabel: 'CS & IT Product Blueprints',
    sampleKeywords: ['Web', 'Full-Stack', 'Database', 'API', 'Recommendation', 'Analytics', 'Distributed'],
    stages: [
      {
        step: 'Stage 01',
        duration: 'Weeks 1–3',
        title: 'Modern Full-Stack Architecture & SQL Modeling',
        deliverable: 'Build a responsive Next.js + PostgreSQL app with authentication and row-level security.',
      },
      {
        step: 'Stage 02',
        duration: 'Weeks 4–7',
        title: 'AI Feature Integration & Search/Recommendation',
        deliverable: 'Add semantic search, personalization ranking, or automated content workflows.',
      },
      {
        step: 'Stage 03',
        duration: 'Weeks 8–11',
        title: 'Production Deployment, SEO & Core Web Vitals',
        deliverable: 'Deploy live on Vercel with structured metadata, sitemaps, and sub-second page loads.',
      },
      {
        step: 'Stage 04',
        duration: 'Weeks 12–14',
        title: 'Conversion Analytics & Portfolio Case Study',
        deliverable: 'Instrument user funnel metrics and publish live demo URLs on your ATS resume.',
      },
    ],
    freeResources: [
      {
        title: 'Full Stack Open (React, Node, GraphQL, TypeScript)',
        provider: 'University of Helsinki',
        cost: 'Free + University Certificate',
        url: 'https://fullstackopen.com/en/',
        focus: 'Production full-stack engineering & testing',
      },
      {
        title: 'Google Digital Marketing & Analytics Academy',
        provider: 'Google Skillshop',
        cost: 'Free + Certificates',
        url: 'https://skillshop.withgoogle.com',
        focus: 'GA4, Search Ads, attribution & conversion CRO',
      },
      {
        title: 'Next.js App Router & PostgreSQL Foundations',
        provider: 'Vercel Learn',
        cost: '100% Free',
        url: 'https://nextjs.org/learn',
        focus: 'SSR, caching, auth & full-stack deployment',
      },
    ],
  },
];
