import {
  NavItem,
  InfoCardItem,
  EducationItem,
  SkillCategory,
  ExperienceItem,
  ProjectItem,
  CertificationItem,
  AchievementItem,
  ContactLinkItem,
} from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DATA = {
  tag: '✦ Welcome to My Portfolio',
  name: 'Kalaiyarasan P.',
  subtitle: 'Biotechnology Student · Aspiring Biotechnologist',
  typedPhrases: [
    'Algal Biotechnology Researcher',
    'Clinical Research Enthusiast',
    'Environmental Biotechnologist',
    'Aspiring Biotechnologist',
    'Science-Driven Innovator',
  ],
  description:
    "Hello, I'm Kalaiyarasan — a Biotechnology student passionate about algal biotechnology, clinical research, environmental sustainability, and scientific innovation. I enjoy working on research-driven projects that address real-world challenges.",
  portraitUrl: '/hero-portrait.jpg',
  badge: '🎓 B.Tech Biotechnology',
};

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a B.Tech Biotechnology student at Muthayammal Engineering College with a strong passion for biotechnology, scientific research, and innovation. My interests lie in algal biotechnology, clinical research, environmental sustainability, and healthcare applications.',
  'I am driven by the potential of biotechnology to solve real-world challenges and improve quality of life through sustainable and science-based solutions. I enjoy learning new technologies, exploring emerging research areas, and developing projects that contribute to both environmental and healthcare advancements.',
  'My goal is to build a career in biotechnology where I can contribute to research, innovation, and the development of impactful solutions that benefit society and support sustainable development.',
];

export const INTEREST_BADGES: string[] = [
  '🌿 Algal Biotechnology',
  '🏥 Clinical Research',
  '🌍 Environmental Sustainability',
  '🧬 Healthcare Applications',
  '🔬 Scientific Innovation',
];

export const INFO_CARDS: InfoCardItem[] = [
  {
    icon: '🎓',
    title: 'B.Tech Biotechnology',
    subtitle: 'Muthayammal Engineering College',
  },
  {
    icon: '📍',
    title: 'Tamil Nadu, India',
    subtitle: 'Available for research & internship',
  },
  {
    icon: '🧪',
    title: 'Research Focus',
    subtitle: 'Algal Biotechnology & Clinical Research',
  },
  {
    icon: '📅',
    title: 'Batch of 2027',
    subtitle: 'Currently pursuing undergraduate studies',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: 'B.Tech in Biotechnology',
    badge: 'Pursuing',
    school: 'Muthayammal Engineering College, Rasipuram, Tamil Nadu',
    meta: '2023 – 2027',
  },
  {
    degree: 'Higher Secondary Education — Class XII',
    school: 'Government Higher Secondary School, V. Kalathur, Tamil Nadu',
    meta: 'Completed 2023 · Percentage: 63%',
  },
  {
    degree: 'Secondary School Education — Class X',
    school: 'Government Higher Secondary School, V. Kalathur, Tamil Nadu',
    meta: 'Completed 2021',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: '🧫 Laboratory Skills',
    skills: [
      'Media Preparation',
      'Algal Cultivation',
      'Biomass Analysis',
      'Sample Handling',
      'PCR & qPCR',
      'Gel Electrophoresis',
      'DNA/RNA Extraction',
      'Microscopy',
      'Spectrophotometry',
      'Chlorophyll Analysis',
    ],
  },
  {
    title: '📊 Research Skills',
    skills: [
      'Scientific Research',
      'Literature Review',
      'Scientific Writing',
      'Data Collection',
      'Data Interpretation',
      'Water Quality Analysis',
      'Research Documentation',
      'Report Preparation',
    ],
  },
  {
    title: '🏥 Clinical Research',
    skills: [
      'ICH-GCP Guidelines',
      'Clinical Trial Ethics',
      'Participant Safety',
      'Informed Consent',
      'Good Clinical Practice',
      'Diagnostic Workflows',
      'Biochemical Assays',
    ],
  },
  {
    title: '🤝 Professional Skills',
    skills: [
      'Communication',
      'Teamwork',
      'Leadership',
      'Problem Solving',
      'MS Office Suite',
      'Good Lab Practices',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: 'Algal Biotechnology Intern',
    year: '2025',
    company: 'Phycosol Ecotech Pvt. Ltd. — Tamil Nadu',
    bullets: [
      'Cultivated and maintained microalgae under controlled indoor conditions; prepared nutrient media and monitored cultures.',
      'Measured water quality parameters: pH, EC, TDS, Optical Density (OD); performed biomass and chlorophyll analysis.',
      'Contributed to CO₂ absorption, wastewater treatment, and biofertilizer application projects.',
      'Identified contamination sources including bacterial, fungal, and protozoan contamination.',
      'Maintained experimental logs, sample records, and documentation per Good Laboratory Practices (GLP).',
      'Prepared scientific reports, posters, and presentations.',
    ],
  },
  {
    role: 'Clinical Biochemistry Intern',
    year: '2025',
    company: 'Sun Laboratory — Tamil Nadu',
    bullets: [
      'Assisted with clinical biochemistry procedures, biological sample handling, and biochemical assays.',
      'Recorded, organized, and verified laboratory data; gained exposure to diagnostic workflows and quality control.',
      'Operated and handled laboratory instruments under supervision; performed routine blood and urine analysis.',
      'Followed laboratory safety protocols, hygiene standards, and Good Laboratory Practices (GLP).',
      'Maintained lab records and followed standard operating procedures (SOPs).',
      'Gained exposure to professional laboratory ethics and patient confidentiality.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hiv-vaccine',
    badge: '🧬 Featured Project',
    type: 'Bioinformatics | Immunoinformatics | Clinical Research',
    title: 'Computational Multi-Epitope HIV Vaccine Design & Clinical Research Analytics',
    objective:
      'Designed a computational multi-epitope HIV vaccine candidate using reverse vaccinology, immunoinformatics, molecular docking, and clinical research analytics — integrating cutting-edge bioinformatics tools with clinical trial simulation.',
    summaryLabel: '🔬 Summary:',
    summaryText:
      'The project involved HIV protein sequence retrieval, epitope prediction, vaccine construct design, phytochemical screening, molecular docking, and simulated clinical trial development with SAS-based data analysis.',
    expandLabel: 'View Key Highlights & Methods',
    highlights: [
      'HIV protein retrieval and sequence analysis from NCBI & BLAST',
      'Physicochemical characterization using ProtParam & PSIPRED',
      'Antigenicity and allergenicity prediction (VaxiJen, AllerTOP)',
      'B-cell, MHC-I, and MHC-II epitope identification via IEDB',
      'Multi-epitope vaccine construct design and population coverage analysis',
      'Phytochemical screening for bioactive compounds',
      'Molecular docking using PyRx; interaction visualization in PyMOL',
      'Clinical trial protocol design & informed consent documentation',
      'SAS-based clinical data analysis and reporting',
    ],
    tags: [
      'Reverse Vaccinology',
      'Epitope Prediction',
      'Molecular Docking',
      'Immunoinformatics',
      'Clinical Trial Design',
      'SAS Analytics',
    ],
    tools: [
      'NCBI',
      'BLAST',
      'ProtParam',
      'PSIPRED',
      'VaxiJen',
      'AllerTOP',
      'IEDB',
      'PyRx',
      'PyMOL',
      'SAS',
    ],
    linkUrl: 'https://damp-water-538.linkyhost.com',
    linkLabel: '🔗 View Project',
  },
  {
    id: 'algae-co2',
    type: 'Environmental Biotechnology Research',
    title: 'Indoor Algae-Based CO₂ Absorption System Using Chlorella vulgaris',
    objective:
      'To evaluate a cost-effective, semi-open indoor PVC photobioreactor cultivating Chlorella vulgaris under ambient conditions (28–32 °C, natural daylight, 25 min/day intermittent aeration) across Natural Source, Commercial, and Chemically Formulated media without external CO₂ dosing.',
    description:
      'Transparent 500 mL PVC columns with a 1:1 culture-to-medium ratio were monitored over 15 days for pH, Electrical Conductivity (EC), Total Dissolved Solids (TDS), Optical Density (OD₆₂₀), gravimetric fresh biomass (6000 rpm), and 90% acetone-extracted Chlorophyll a & b.',
    summaryLabel: '📊 Key Results:',
    summaryText:
      'The Natural Source Medium delivered the highest Day-15 biomass yield (21.12 g/L), total chlorophyll concentration (15.9774 mg/L—over 3× Bold’s Basal Medium benchmarks), and cell density (OD₆₂₀ 0.45 vs. 0.41 Chemical and 0.35 Commercial), confirming sustainable indoor CO₂ biofixation.',
    expandLabel: 'View Project Highlights',
    highlights: [
      'Fabricated sealed transparent ~500 mL PVC sheet columns in a semi-open vertical indoor photobioreactor setup.',
      'Cultivated Chlorella vulgaris (1:1 culture-to-medium ratio) under 100% natural sunlight at ambient 28–32 °C and 50–70% RH.',
      'Compared Natural Source, Commercial, and Chemically Formulated growth media with 25 min/day intermittent aeration.',
      'Tracked daily pH (9.61 → 9.77), EC, and TDS (4130 → 8618 mg/L) using a handheld multiparameter meter per APHA (2017) guidelines.',
      'Measured cell proliferation daily via photoelectric colorimetry (OD₆₂₀), reaching 0.45 in Natural Source Medium vs. 0.41 Chemical and 0.35 Commercial.',
      'Quantified fresh biomass gravimetrically (W₂ − W₁ at 6000 rpm, 3 min), achieving 21.12 g/L Day-15 harvest yield (21.35 cumulative weekly total).',
      'Extracted pigments in 90% acetone (24 h dark incubation) to determine Chlorophyll a & b, peaking at 15.9774 mg/L total chlorophyll.',
      'Demonstrated active photosynthetic CO₂ drawdown reflected by alkaline pH elevation and reduced carbonic acid concentration.',
      'Research supported and guided by Dr. N. Kanagam, CEO & Founder of Phycosol Ecotech Pvt. Ltd., Chennai.',
    ],
    tags: [
      'Algal Cultivation',
      'Biomass Analysis',
      'Chlorophyll Estimation',
      'Environmental Biotechnology',
      'CO₂ Sequestration',
      'Physicochemical Profiling',
    ],
    tools: [
      'PVC Photobioreactor',
      'Multiparameter Meter (pH/EC/TDS)',
      'Photoelectric Colorimeter (OD₆₂₀)',
      'Centrifuge (6000 rpm)',
      '90% Acetone Spectrophotometry',
    ],
    linkUrl: 'https://linkjar.cc/d42156fe/',
    linkLabel: '🔗 View Project',
  },
  {
    id: 'microbial-alkaloids-breast-cancer',
    badge: '🔬 Final-Year Mini Project',
    type: 'My Role: Team Leader',
    title:
      'Computational Evaluation of Microbial Alkaloids as Potential Anticancer Agents for Human Breast Cancer',
    objective:
      'To isolate and characterize a fluorescent Pseudomonas-like bacterial isolate from rhizosphere soil, analyze its crude ethyl acetate extract using GC-MS and FTIR, and computationally evaluate tryptanthrin against three breast cancer-associated protein targets (HER2, ERα and PR) through molecular docking.',
    summaryLabel: '📊 Research Outcome:',
    summaryText:
      'HER2 showed the most favourable predicted binding energy among the three selected protein targets. The findings provide preliminary computational insights into tryptanthrin–protein interactions and require further experimental validation.',
    expandLabel: 'View Project Highlights',
    highlights: [
      'Isolated and characterized a fluorescent Pseudomonas-like bacterial isolate from rhizosphere soil.',
      'Prepared crude ethyl acetate extract for microbial metabolite analysis.',
      'Identified 36 chromatographic peaks using Gas Chromatography–Mass Spectrometry (GC-MS).',
      'Analysed functional groups in the extract using Fourier Transform Infrared Spectroscopy (FTIR).',
      'Performed molecular docking of tryptanthrin against three breast cancer-associated protein targets: HER2, ERα and PR.',
      'Compared predicted binding energies to evaluate potential protein–ligand interactions.',
    ],
    tags: [
      'Microbial Isolation and Characterization',
      'Ethyl Acetate Extraction',
      'GC-MS and FTIR Analysis',
      'Molecular Docking',
      'Protein–Ligand Interaction Analysis',
    ],
    tools: ['AutoDock Tools Version 1.5.6', 'PyMOL'],
    linkUrl:
      'https://pdftourl.net/files/1797934559899-2598f839-a9b7-47fe-ba3f-baf2b64fc58c.pdf',
    linkLabel: '📄 View Project Report',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-ich-gcp-e6r3',
    icon: '🏅',
    title: 'ICH Good Clinical Practice (GCP) E6(R3)',
    organization: 'The Global Health Network',
    skillsGained: [
      'Core principles of Good Clinical Practice',
      'Ethical conduct of clinical trials',
      'Protection of clinical trial participants',
      'Roles and responsibilities of investigators and trial stakeholders',
      'Data integrity and reliable clinical trial results',
    ],
  },
  {
    id: 'cert-iit-madras-clinical-trials',
    icon: '🏅',
    title:
      'Current Regulatory Requirements for Conducting Clinical Trials in India for Investigational New Drugs/New Drugs (Version 3.0)',
    organization: 'IIT Madras',
    category: 'Clinical Research | Drug Regulatory Affairs',
    description:
      'Completed a course covering the current regulatory requirements for conducting clinical trials in India, focusing on investigational new drugs, new drug approvals, clinical trial regulations, and regulatory compliance.',
    skillsGained: [
      'Indian Drug Regulatory System',
      'Preclinical Research and Clinical Trials',
      'Bioavailability and Bioequivalence (BA/BE)',
      'Research Ethics and Good Clinical Practice (GCP)',
      'Investigational New Drugs and New Drug Approval',
      'Clinical Trial Documentation',
      'Clinical Trial Monitoring and Compliance',
      'Drug Development and Online Regulatory Submissions',
    ],
  },
  {
    id: 'cert-dna-barcode-writing',
    icon: '🏅',
    title: 'Scientific Research Writing & Publication',
    organization: 'DNA Barcode Biotechnology',
    year: '2026',
    description:
      'Workshop on "From Research Idea to Publication: A Practical Guide to Scientific Writing" focused on manuscript preparation, research communication, and academic publishing standards.',
    skillsGained: [
      'Scientific Writing',
      'Manuscript Preparation',
      'Research Publication',
      'Academic Communication',
    ],
    certificateUrl: '/cert-dna-barcode.png',
  },
  {
    id: 'cert-gcp-nida',
    icon: '🏅',
    title: 'Good Clinical Practice – NIDA (2025)',
    organization: 'NIDA Clinical Trials Network',
    year: '2025',
    skillsGained: [
      'Good Clinical Practice (GCP) compliance',
      'Human subject protection & informed consent',
      'Adverse event reporting & participant safety',
      'Clinical research protocol adherence',
    ],
  },
  {
    id: 'cert-nptel-exp-biotech',
    icon: '🏅',
    title: 'NPTEL – Experimental Biotechnology',
    organization: 'NPTEL',
    skillsGained: [
      'Experimental design in biotechnology',
      'Molecular biology & analytical laboratory techniques',
      'Bioprocess instrumentation & assay workflows',
      'Experimental data analysis & interpretation',
    ],
  },
  {
    id: 'cert-nptel-stress-mgmt',
    icon: '🏅',
    title: 'NPTEL – Stress Management',
    organization: 'NPTEL',
    skillsGained: [
      'Workplace & academic stress management strategies',
      'Resilience building & cognitive coping techniques',
      'Time management & productivity balance',
      'Emotional well-being in professional environments',
    ],
  },
  {
    id: 'cert-cancer-cell-culture',
    icon: '🏅',
    title: 'Cancer Cell Culture – Sathyabama Institute',
    organization: 'Sathyabama Institute of Science and Technology',
    skillsGained: [
      'Aseptic mammalian cell culture techniques',
      'Media preparation, subculturing & cell passaging',
      'Cell viability estimation & cytotoxicity assays',
      'Contamination control in biosafety cabinets',
    ],
  },
  {
    id: 'cert-qa-qc-pharma',
    icon: '🏅',
    title: 'QA/QC & Pharmaceutical Production',
    organization: 'Pharmaceutical Training Program',
    skillsGained: [
      'Quality Assurance (QA) & Quality Control (QC) systems',
      'Good Manufacturing Practices (GMP) standards',
      'Batch documentation & standard operating procedures (SOPs)',
      'Pharmaceutical quality testing & regulatory compliance',
    ],
  },
  {
    id: 'cert-rna-isolation-qpcr',
    icon: '🏅',
    title: 'RNA Isolation & qPCR Workshop',
    organization: 'Molecular Biology Hands-On Workshop',
    skillsGained: [
      'Total RNA extraction & purification protocols',
      'RNA purity & concentration assessment',
      'cDNA synthesis & real-time quantitative PCR (qPCR)',
      'Gene expression amplification curve interpretation',
    ],
  },
  {
    id: 'cert-dot-elisa-mec',
    icon: '🏅',
    title: 'Dot ELISA Workshop – MEC',
    organization: 'Muthayammal Engineering College (MEC)',
    skillsGained: [
      'Antigen–antibody immunodiagnostic principles',
      'Dot-blot ELISA membrane assay execution',
      'Enzyme-linked substrate detection & interpretation',
      'Diagnostic sensitivity & specificity evaluation',
    ],
  },
  {
    id: 'cert-clinical-trial-mgmt',
    icon: '🏅',
    title: 'Clinical Trial Management',
    organization: 'Clinical Research Training',
    skillsGained: [
      'Clinical trial lifecycle & site coordination',
      'Essential trial documentation & Trial Master File (TMF)',
      'Participant recruitment, screening & retention workflows',
      'Clinical monitoring & regulatory audit readiness',
    ],
  },
  {
    id: 'cert-smart-india-hackathon',
    icon: '🏆',
    title: 'Smart India Hackathon – 2026',
    organization: 'Government of India',
    year: '2026',
    skillsGained: [
      'Science-driven problem solving & rapid prototyping',
      'Interdisciplinary teamwork & innovation pitching',
      'Translational biotechnology solution design',
      'Technical documentation & presentation',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    year: '2026',
    icon: '🏆',
    title: 'Smart India Hackathon',
    organization: 'Government of India',
    description:
      "Participated in Smart India Hackathon 2026, one of India's largest innovation platforms, presenting a science-driven solution to a real-world challenge.",
  },
  {
    year: '2025',
    icon: '🎓',
    title: 'IDE Bootcamp — Varanasi',
    organization: 'Innovation & Design Entrepreneurship Bootcamp',
    description:
      'Selected to attend the prestigious IDE Bootcamp in Varanasi — a national-level program focused on innovation, design thinking, and entrepreneurship for students.',
  },
  {
    year: '2025',
    icon: '🌿',
    title: 'Algal Biotechnology Research',
    organization: 'Phycosol Ecotech Pvt. Ltd.',
    description:
      'Successfully completed research internship contributing to CO₂ absorption and wastewater treatment projects using microalgae — gaining hands-on environmental biotechnology expertise.',
  },
  {
    year: '2025',
    icon: '🔬',
    title: 'CO₂ Sequestration Research',
    organization: 'Muthayammal Engineering College',
    description:
      'Led an independent research project on indoor algae-based CO₂ absorption using Chlorella vulgaris, demonstrating that natural-source media outperforms commercial alternatives.',
  },
];

export const CONTACT_LINKS: ContactLinkItem[] = [
  {
    icon: '📧',
    label: 'Email',
    value: 'kalaiyarasan8504@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=kalaiyarasan8504@gmail.com',
    external: true,
  },
  {
    icon: '📱',
    label: 'Phone',
    value: '+91 7339005728',
    href: 'tel:+917339005728',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/kalaiyarasan-p-biotech',
    href: 'https://www.linkedin.com/in/kalaiyarasan-p-biotech/',
    external: true,
  },
  {
    icon: '📸',
    label: 'Instagram',
    value: '@kalai_king_55',
    href: 'https://www.instagram.com/kalai_king_55',
    external: true,
  },
];
