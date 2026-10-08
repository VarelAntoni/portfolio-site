export const profile = {
  name: "Muhammad Varel Antoni",
  role: "AI Engineer (Graduate Trainee)",
  company: "99 Group",
  tagline: "AI/ML Engineer | Ex-Computer Vision Engineer Intern @ CADIT Consultants Asia Pte Ltd | Ex-Data Scientist Intern @ PT Telkom Indonesia | Fresh Graduate Information Technology Student @ University of Brawijaya",
  positioning: "I build AI systems that move business numbers.",
  summary:
    "Information Technology graduate (GPA 3.83, Universitas Brawijaya) and AI Engineer at 99 Group. I design autonomous voice agents, production LLM pipelines, and computer vision systems that deliver verifiable business impact-from 2.9x lead conversion to live factory line validation.",
  photo: "/assets/profile/me.jpg",
  location: "Jakarta, Indonesia",
  timezone: "WIB (UTC+7)",
  email: "varelantoni@gmail.com",
  phone: "+62 878-3646-6177",
  whatsapp: "6287836466177",
  github: "https://github.com/VarelAntoni",
  linkedin: "https://www.linkedin.com/in/muhammadvarelantoni/",
  cv: "https://drive.google.com/file/d/1LVSztlz3LhSBtgvXpi8cjPNdCJvFKKn7/view?usp=sharing",
  education: {
    school: "Universitas Brawijaya",
    degree: "Bachelor of Information Technology",
    gpa: "3.83 / 4.00",
    period: "Aug 2022 - Jan 2026"
  }
};

export const about = {
  title: "About Me",
  paragraphs: [
    "I'm Muhammad Varel Antoni, an Information Technology student at the University of Brawijaya with a strong interest in Data Science, Machine Learning Engineer and Artificial Intelligence. I enjoy transforming data into meaningful insights and building practical AI solutions that address real-world problems. My experience includes developing end-to-end machine learning pipelines from data preparation and modeling to evaluation and deployment across projects in computer vision and LLM-based applications.",
    "Beyond modeling, I focus on delivering usable and impactful products by designing clear workflows, ensuring high-quality data, and deploying prototypes using tools such as Streamlit and others for real-world testing. I am continuously learning and highly motivated to contribute to internship or project opportunities as a Data Scientist, Machine Learning Engineer, or Computer Vision Engineer, collaborating with teams to build reliable, user-centered AI systems."
  ]
};

export const keyMetrics = [
  {
    numeral: "2.9x",
    label: "Lead conversion to interest vs manual telesales",
    subtext: "Voice AI Calling • 99 Group"
  },
  {
    numeral: "+98%",
    label: "Organic click growth on KPR landing pages",
    subtext: "AI Content Automation • Rumah123"
  },
  {
    numeral: "95.68%",
    label: "Test accuracy in spatio-temporal video classification",
    subtext: "Skeletal + Optical Flow Pipeline"
  },
  {
    numeral: "3.83",
    label: "Cumulative GPA out of 4.00",
    subtext: "Universitas Brawijaya • IT"
  }
];

export const caseStudies = [
  {
    id: "01",
    title: "AI Call Voice Automation",
    client: "99 Group",
    clientLogo: "/assets/company/99.png",
    year: "2026",
    headlineOutcome: "2.9x higher lead conversion to Interest stage vs manual telesales",
    metricNumeral: "2.9x",
    metricLabel: "Interest Stage Conversion",
    metricContext: "4.35% automated vs 1.52% manual telesales. 2.1x higher conversion to SVS (1.09% vs 0.51%).",
    problem:
      "Telesales agents faced high volumes of incoming property leads with uneven responsiveness, resulting in delayed contact, low early engagement, and high cost per qualified lead.",
    whatIBuilt:
      "Architected and deployed an autonomous conversational voice calling system using Retell AI, n8n orchestration, and custom LLM prompts. The agent independently dials leads, parses buyer intent in real time, handles questions, and records qualification data directly into the CRM.",
    result:
      "Achieved a 2.9x higher conversion rate to the Interest stage (4.35% vs 1.52%) and a 2.1x higher conversion rate to Site Visit Scheduled (1.09% vs 0.51%) compared to the manual telesales team.",
    stack: ["Python", "Retell AI", "n8n", "LLMs", "Prompt Engineering", "Webhooks", "Go"],
    thumb: null,
    link: null
  },
  {
    id: "02",
    title: "AI Content Generation Engine for Rumah123",
    client: "99 Group (Rumah123)",
    clientLogo: "/assets/company/99.png",
    year: "2026",
    headlineOutcome: "+98% organic click growth and +87% CTR improvement",
    metricNumeral: "+98%",
    metricLabel: "Organic Click Growth",
    metricContext: "Across a 7 Aug - 3 Sept 2026 evaluation window, alongside an 87% CTR increase.",
    problem:
      "Manually scaling high-intent mortgage (KPR) landing pages across hundreds of bank schemes and developer partnerships created a severe content bottleneck and unpredictable SEO quality.",
    whatIBuilt:
      "Engineered an automated LLM-driven content generation pipeline equipped with deterministic quality guardrails, programmatic keyword injection, and structural validation to generate production-ready editorial copy.",
    result:
      "Drove organic click growth of up to 98% and improved search click-through rate (CTR) by up to 87% across the evaluated production window, eliminating weeks of manual copy backlog.",
    stack: ["Python", "LLMs", "Prompt Engineering", "SEO Architecture", "n8n", "TypeScript"],
    thumb: null,
    link: null
  },
  {
    id: "03",
    title: "Assembly-Line Real-Time Quality Inspection",
    client: "CADIT Consultants Asia",
    clientLogo: "/assets/company/cadit.png",
    year: "2025-2026",
    headlineOutcome: "Deployed in live factory production with real-time text extraction",
    metricNumeral: "100%",
    metricLabel: "Live Line Deployment",
    metricContext: "Continuous component validation and OCR on an active manufacturing line.",
    problem:
      "Manual visual inspection of assembled components on the factory floor was subject to inspector fatigue, variable lighting, and missed defects in fast-moving line cycles.",
    whatIBuilt:
      "Constructed an edge-ready computer vision inspection system integrating custom PyTorch models, dynamic region-of-interest (ROI) logic, and automated OCR text extraction to validate critical component placements instantly.",
    result:
      "Deployed and validated the solution directly on an active industrial assembly line, providing reliable pass/fail signals to support automated quality-control decisions with zero line stoppage.",
    stack: ["Python", "PyTorch", "OpenCV", "CVAT", "GitLab", "Docker"],
    thumb: null,
    link: null
  },
  {
    id: "04",
    title: "Early Detection of Cow Lameness (AI-Based Monitoring)",
    client: "CADIT Consultants Asia",
    clientLogo: "/assets/company/cadit.png",
    year: "2025 - 2026",
    headlineOutcome: "95.68% accuracy across 4 severity tiers without wearable sensors",
    metricNumeral: "95.68%",
    metricLabel: "Test Accuracy",
    metricContext: "Classifies lameness across 4 severity levels using 40-frame temporal sequences.",
    problem:
      "Undetected dairy cattle lameness severely reduces milk yield and animal welfare. Conventional automated methods depend on costly, fragile wearable sensors that stress the animals.",
    whatIBuilt:
      "Developed a non-invasive spatio-temporal deep learning pipeline combining YOLOv11 pose estimation to track anatomical joints (hooves, knees), Dense Optical Flow (Farneback) to capture dynamic gait velocities, and a Bidirectional LSTM network over 40-frame sequence windows.",
    result:
      "Achieved 95.68% test accuracy across Healthy, Mild, Moderate, and Severe classes, proving the feasibility of continuous smart-farming camera surveillance without wearable hardware.",
    stack: ["Python", "PyTorch", "YOLOv11", "LSTM", "Optical Flow", "OpenCV"],
    thumb: "/assets/projects/cow_lameness_result.png",
    link: "https://github.com/VarelAntoni/Early-Detection-of-Cow-Lameness"
  },
  {
    id: "05",
    title: "AI Knowledge Continuity Assistant",
    client: "Independent / Production Prototype",
    clientLogo: null,
    year: "2025",
    headlineOutcome: "Sub-second contextual candidate Q&A powered by RAG",
    metricNumeral: "<1s",
    metricLabel: "Query Response Latency",
    metricContext: "Real-time semantic vector retrieval over candidate records and portfolio data.",
    problem:
      "Recruiters and hiring managers spend hours sifting through static PDF resumes, unable to immediately verify project details, metric context, or technical contributions.",
    whatIBuilt:
      "Built an interactive conversational assistant web application deploying a Retrieval-Augmented Generation (RAG) architecture with FAISS vector search, Google Gemini API, and prompt engineering guardrails.",
    result:
      "Delivers instant, verifiable candidate background queries with cited source context and low latency, deployed publicly on Streamlit for live recruiter interactions.",
    stack: ["Python", "LangChain", "Gemini API", "FAISS", "Streamlit", "RAG"],
    thumb: "/assets/projects/get_to_know.png",
    link: "https://gettoknowvarel.streamlit.app/"
  }
];

export const allProjects = [
  {
    title: "Early Detection of Cow Lameness (AI-Based Monitoring)",
    thumb: "/assets/projects/cow_lameness_result.png",
    category: "CADIT Consultants Asia • Computer Vision",
    desc: "Engineered at CADIT Consultants Asia: Spatio-temporal deep learning combining YOLOv11 Pose Estimation and Dense Optical Flow to classify cow lameness severity with 95.68% accuracy.",
    tech: ["Python", "PyTorch", "YOLOv11", "LSTM", "OpenCV", "Optical Flow"],
    demo: "",
    repo: "https://github.com/VarelAntoni/Early-Detection-of-Cow-Lameness"
  },
  {
    title: "Facility Maintenance Request Website (AI-Powered)",
    thumb: "/assets/projects/warp.png",
    category: "Computer Vision • Gemini API",
    desc: "AI damage reporting web application where custom-trained YOLOv9 detects facility damage and auto-generates descriptive reports via Google Gemini API.",
    tech: ["Python", "YOLOv9", "Gemini API", "Streamlit", "Roboflow", "Railway"],
    demo: "https://warp1.up.railway.app/",
    repo: "https://github.com/adhiyasaa/Warp/tree/varel-docker"
  },
  {
    title: "Short-Video Food Recommender System",
    thumb: "/assets/projects/food_recommender.png",
    category: "Recommender Systems • Deep Learning",
    desc: "'For You Page'-style food ordering platform powered by a hybrid recommender system achieving 0.98 AUC and 97% preference prediction accuracy.",
    tech: ["Python", "Recommender Systems", "Deep Learning", "TensorFlow", "FastAPI"],
    demo: "https://drive.google.com/file/d/1Y1NsAsONjWcMM15Gwr2Npu6QwilvOBwv/view?usp=sharing",
    repo: "https://github.com/YusufLeoR/sistem-rekomendasi_mie-ayam-rohimah/tree/main"
  },
  {
    title: "AI Knowledge Continuity Assistant",
    thumb: "/assets/projects/get_to_know.png",
    category: "LLM • RAG • Vector Search",
    desc: "Interactive conversational assistant web app letting recruiters query candidate background, metrics, and experience in real time with cited grounding.",
    tech: ["Python", "LangChain", "Gemini API", "FAISS", "Streamlit", "RAG"],
    demo: "https://gettoknowvarel.streamlit.app/",
    repo: "https://github.com/VarelAntoni/machine_learning_project/tree/main/chat_cv"
  },
  {
    title: "Baby Position Safety Detection (YOLOv9)",
    thumb: "/assets/projects/bod.png",
    category: "Computer Vision • Safety AI",
    desc: "Custom YOLOv9 model detecting baby positions (sleeping, standing, near bed edge) under variable lighting conditions for child safety monitoring.",
    tech: ["Python", "YOLOv9", "Roboflow", "CVAT", "PyTorch"],
    demo: "",
    repo: "https://github.com/VarelAntoni/machine_learning_project/tree/main/baby_object_detection"
  },
  {
    title: "Personal Color Detector (DBS Capstone)",
    thumb: "/assets/projects/dbs.png",
    category: "Coding Camp 2026 DBS • ML Cohort",
    desc: "Capstone project at Coding Camp 2026 by DBS Foundation as Machine Learning Engineer Cohort. CNN-based classification model identifying facial color tones to provide styling recommendations, deployed as an interactive dashboard.",
    tech: ["Python", "CNN", "Streamlit", "Computer Vision", "TensorFlow"],
    demo: "https://color-tone-detector.vercel.app/home",
    repo: "https://github.com/Capstone-Coding-Camp-CC25-CF139"
  },
  {
    title: "Heart Disease Prediction Dashboard",
    thumb: "/assets/projects/hdp.png",
    category: "Machine Learning • Diagnostics",
    desc: "Supervised classification model with hyperparameter tuning, deployed via an interactive diagnostics dashboard with full feature interpretability.",
    tech: ["Python", "Machine Learning", "Streamlit", "Scikit-Learn"],
    demo: "https://varelantoni-dashboard.streamlit.app/heart_disease_prediction",
    repo: "https://github.com/VarelAntoni/machine_learning_project/tree/main/heart_disease_prediction"
  }
];

export const experience = [
  {
    role: "AI Engineer (Graduate Trainee)",
    company: "99 Group",
    logoPng: "/assets/company/99.png",
    period: "May 2026 - Present",
    location: "Jakarta, Indonesia",
    isCurrent: true,
    outcomes: [
      "Built and launched autonomous conversational voice calling agents for inbound property leads; achieved 2.9x higher conversion to Interest stage (4.35% vs 1.52%) and 2.1x higher conversion to SVS (1.09% vs 0.51%) vs manual telesales.",
      "Designed an automated LLM content generation process with deterministic quality guardrails for Rumah123 KPR pages, driving +98% organic clicks and +87% CTR over an evaluation month.",
      "Developed an omnichannel real-estate CRM integrating WhatsApp, Gupshup, and 3CX telephony into a single platform with automated deployment workflows."
    ],
    metrics: [
      "2.9x Lead Conversion",
      "2.1x SVS Conversion",
      "+98% Organic Clicks",
      "+87% CTR"
    ],
    tools: ["Python", "Retell AI", "n8n", "LLMs", "Prompt Engineering", "SEO", "TypeScript", "React", "Go"]
  },
  {
    role: "Computer Vision Engineer - Intern",
    company: "CADIT Consultants Asia Pte Ltd",
    logoPng: "/assets/company/cadit.png",
    period: "Oct 2025 - Jan 2026",
    location: "Jakarta, Indonesia",
    isCurrent: false,
    outcomes: [
      "Engineered an AI-based monitoring system for Early Detection of Cow Lameness, combining YOLOv11 pose estimation, Dense Optical Flow (Farneback), and Bi-LSTM to achieve 95.68% test accuracy across 4 severity tiers without wearable sensors.",
      "Built real-time quality inspection system for a manufacturing assembly line automating component placement validation and OCR text extraction.",
      "Validated and deployed computer vision inspection systems in live factory production, ensuring high-accuracy pass/fail signals to support automated quality control."
    ],
    metrics: ["95.68% Cow Lameness Accuracy", "Live Factory Floor Deployment", "Automated Visual Inspection"],
    tools: ["Python", "PyTorch", "YOLOv11", "LSTM", "Optical Flow", "CVAT", "GitLab", "YOLO", "OpenCV", "Docker"]
  },
  {
    role: "Data Scientist - Intern",
    company: "PT Telkom Indonesia",
    logoPng: "/assets/company/telkom.png",
    period: "May 2025 - Aug 2025",
    location: "Bandung, Indonesia",
    isCurrent: false,
    outcomes: [
      "Constructed an internal knowledge retrieval chatbot with RAG over company documentation to accelerate internal team decision-making.",
      "Trained a custom computer vision model to classify infant sleeping and standing postures near bed edges for an automated safety monitoring initiative."
    ],
    metrics: ["Enterprise Knowledge RAG", "Safety Monitoring Model"],
    tools: ["Python", "Roboflow", "Streamlit", "Google Colab", "GitHub", "YOLOv9", "FAISS"]
  },
  {
    role: "Data Scientist - Project-Based Internship",
    company: "Home Credit Indonesia",
    logoPng: "/assets/company/homecredit.png",
    period: "Dec 2024",
    location: "Remote",
    isCurrent: false,
    outcomes: [
      "Completed intensive project-based internship applying Big Data, data warehousing, and machine learning pipelines to financial consumer datasets.",
      "Earned an average score of 81/100 on model validation and business presentation assessments."
    ],
    metrics: ["Evaluation Score 81/100"],
    tools: ["Excel", "MySQL", "Python", "Google Colab", "Scikit-Learn"]
  }
];

export const professionalTraining = [
  {
    role: "Machine Learning Engineer Cohort",
    org: "Coding Camp 2026 by DBS Foundation",
    logoPng: "/assets/company/dbs.png",
    period: "Feb 2026 - Jun 2026",
    capstone: "Personal Color Detector (DBS Capstone)",
    capstoneDemo: "https://color-tone-detector.vercel.app/home",
    capstoneRepo: "https://github.com/Capstone-Coding-Camp-CC25-CF139",
    detail: "Completed intensive Machine Learning Engineer Cohort path covering data engineering, ML algorithms, deep learning architectures, and GenAI (earned 13 verified certificates). Developed 'Personal Color Detector' as the final capstone project.",
    tools: ["Machine Learning", "Deep Learning", "TensorFlow", "Generative AI", "Python", "Streamlit"]
  },
  {
    role: "Machine Learning & AI Bootcamp Graduate (Batch 14)",
    org: "DQLab",
    logoPng: "/assets/company/dqlab.png",
    period: "Oct 2024 - Dec 2024",
    capstone: "Heart Disease Prediction Model",
    capstoneDemo: "https://varelantoni-dashboard.streamlit.app/heart_disease_prediction",
    capstoneRepo: "https://github.com/VarelAntoni/machine_learning_project/tree/main/heart_disease_prediction",
    detail: "Completed 3-month intensive bootcamp in ML and Deep Learning. Capstone Project: Heart Disease Prediction Model. Recognized as one of the best participants.",
    tools: ["Python", "Google Colab", "Streamlit", "Machine Learning", "Scikit-Learn"]
  }
];

export const competitionsAndLeadership = [
  {
    type: "Award",
    title: "1st Place Winner",
    event: "ICT Business Idea Competition (ITCC)",
    year: "2024",
    detail: "Awarded top national position for designing a viable, tech-enabled enterprise platform."
  },
  {
    type: "Award",
    title: "1st Place Winner",
    event: "Pokja Scientific Competition - Business Plan",
    year: "2024",
    detail: "Secured 1st place with a validated financial and go-to-market plan for an AI product."
  },
  {
    type: "Competition",
    title: "Finalist",
    event: "COMPFEST 17 - AI Innovation Challenge",
    year: "2025",
    detail: "Selected as national finalist in Indonesia's premier university-level AI competition."
  },
  {
    type: "Leadership",
    title: "Manager of Organizational Development",
    event: "Society of Renewable Energy UB (HR Division)",
    year: "2024 - 2025",
    logo: "/assets/org/SREUB.png",
    detail: "Directed internal development programs, leadership workshops, and performance evaluations."
  },
  {
    type: "Leadership",
    title: "Project Officer",
    event: "Study With SRE x Lawnergy Talks",
    year: "2024",
    logo: "/assets/org/SREUB.png",
    detail: "Coordinated four functional teams across planning, logistics, and guest speaker relations."
  },
  {
    type: "Organization",
    title: "Public Relations Staff of FILKOMPRENEUR 2023",
    event: "BEM FILKOM UB",
    year: "2023",
    logo: "/assets/org/filkomprenuer.png",
    detail: "Managed public relations, media outreach, and communication to promote student entrepreneurship."
  },
  {
    type: "Organization",
    title: "Facilitator of Synergy of Symphony 2023",
    event: "KBMDSI FILKOM UB",
    year: "2023",
    logo: "/assets/org/sos.png",
    detail: "Guided new students and fostered an inclusive academic environment."
  },
  {
    type: "Organization",
    title: "Public Relations Staff of Leader of Tomorrow 5.0",
    event: "BEM FILKOM UB",
    year: "2023",
    logo: "/assets/org/lot.png",
    detail: "Handled external communications and media strategies."
  },
  {
    type: "Organization",
    title: "Security Staff of Inauguration FILKOM 2022",
    event: "BEM FILKOM UB",
    year: "2022",
    logo: "/assets/org/inau.png",
    detail: "Ensured event safety and protocol enforcement."
  }
];

export const certifications = [
  {
    title: "Forward Program",
    issuer: "McKinsey.org - McKinsey & Company",
    year: "2026",
    logo: "/assets/company/mckinsey.svg",
    icon: "simple-icons:mckinseyandcompany"
  },
  {
    title: "Introduction to Microsoft Excel",
    issuer: "Coursera",
    year: "2025",
    icon: "simple-icons:coursera"
  },
  {
    title: "Data Science Project-Based Internship",
    issuer: "Rakamin Academy x Home Credit Indonesia",
    year: "2024",
    logo: "/assets/company/homecredit.png",
    icon: "mdi:certificate-outline"
  },
  {
    title: "Belajar Dasar Data Science",
    issuer: "Dicoding Indonesia",
    year: "2024",
    icon: "mdi:school-outline"
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Accenture North America - Forage",
    year: "2024",
    icon: "simple-icons:accenture"
  },
  {
    title: "10+ SQL & MySQL Credentials",
    issuer: "DQLab",
    year: "2024",
    logo: "/assets/company/dqlab.png",
    icon: "simple-icons:mysql"
  },
  {
    title: "ASEAN Data Science Explorers Enablement",
    issuer: "SAP (Analytics Cloud & Build Apps)",
    year: "2024",
    icon: "simple-icons:sap"
  }
];
