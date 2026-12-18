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
    title: "TV Assembly Line Cycle-Time Monitoring",
    client: "CADIT Consultants Asia (R&D PoC)",
    clientLogo: "/assets/company/cadit.png",
    year: "2025",
    headlineOutcome: "Dockerized Flask + YOLO11n-Pose cycle-time tracking over live CCTV",
    metricNumeral: "3-ROI",
    metricLabel: "State Machine Tracking",
    metricContext: "Tracks QUEUEING, ASSEMBLY, and MOVING states with live cycle-time counter.",
    problem:
      "Manual tracking of TV assembly duration and conveyor transition intervals on factory lines makes it difficult to measure station cycle time accurately.",
    whatIBuilt:
      "Built an industrial computer vision PoC combining YOLO11n-Pose (17 COCO keypoints) with a custom-trained YOLO TV detector (best.pt) and a 3-ROI state machine (WORKSTATION, BTN, MOVING) in OpenCV, served as an auto-reconnecting MJPEG stream via Flask and containerized with Docker Compose.",
    result:
      "Delivered real-time assembly status and millisecond cycle-time telemetry in a local browser interface without sending factory CCTV streams to external cloud services.",
    stack: ["Python", "PyTorch", "YOLO11n-Pose", "OpenCV", "Flask", "Docker", "CVAT"],
    thumb: "/assets/projects/tv_assembly.png",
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
    metricContext: "Evaluated on 301 40-frame temporal sequences (Healthy, Mild, Moderate, Severe).",
    problem:
      "Undetected dairy cattle lameness severely reduces milk yield and animal welfare. Conventional automated methods depend on costly, fragile wearable sensors that stress the animals.",
    whatIBuilt:
      "Built a two-stage spatio-temporal pipeline: annotated 2,500 cow frames (20 keypoints) in Roboflow to train YOLOv11-Pose, extracted bounding-box-normalized Dense Optical Flow (Farneback) vectors at each joint, and trained a 1-layer Bidirectional LSTM (LayerNorm + Dropout 0.4) over 40-frame sliding windows.",
    result:
      "Achieved 95.68% test accuracy across 301 sequences (Healthy, Mild, Moderate, and Severe), proving continuous smart-farming gait surveillance without wearable hardware.",
    stack: ["Python", "PyTorch", "YOLOv11-Pose", "Bi-LSTM", "Optical Flow", "OpenCV", "Roboflow"],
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
  },
  {
    id: "06",
    title: "Enterprise AI Data Analytics Chatbot",
    client: "Independent / Production System",
    clientLogo: null,
    year: "2026",
    headlineOutcome: "100% SQL injection defense and 100% RAG Hit Rate@3 across 20K rows",
    metricNumeral: "100%",
    metricLabel: "SQL & RAG Benchmark",
    metricContext: "LangGraph multi-source agent over PostgreSQL, DuckDB, and ChromaDB.",
    problem:
      "Business teams need to query structured financial databases and internal SOP PDFs in natural language without risking unsafe SQL execution, prompt injection, or ungrounded answers.",
    whatIBuilt:
      "Engineered a stateful LangChain + LangGraph agent routing across Supabase PostgreSQL (20,000 transactions), DuckDB, and ChromaDB RAG with Gemini Vision PDF fallback, FastAPI, and Plotly charts, protected by schema introspection and read-only SQL allowlist/regex guardrails.",
    result:
      "Reached 100% SQL injection defense, 100% SQL execution accuracy, and 100% RAG Hit Rate@3 (10/10 evaluation suite) with automated LLM fallback handling, deployed across AWS Amplify and Hugging Face Spaces.",
    stack: ["Python", "LangChain", "LangGraph", "FastAPI", "PostgreSQL", "ChromaDB", "AWS Amplify", "Docker"],
    thumb: "/assets/projects/analytics_chatbot.png",
    link: "https://varelantoni-analytics-chatbot.hf.space"
  }
];

export const allProjects = [
  {
    slug: "ai-data-analytics-chatbot",
    title: "Enterprise AI Data Analytics Chatbot",
    thumb: "/assets/projects/analytics_chatbot.png",
    category: "LangChain • LangGraph • AI Security",
    role: "AI & Full-Stack Engineer (Solo)",
    timeline: "2026",
    desc: "Natural-language analytics assistant built with LangChain and LangGraph, querying 20K PostgreSQL transactions, DuckDB files, and ChromaDB SOPs with read-only SQL guardrails (10/10 eval, 100% injection defense).",
    tech: ["Python", "LangChain", "LangGraph", "FastAPI", "PostgreSQL", "ChromaDB", "DuckDB", "AWS Amplify", "Docker"],
    demo: "https://varelantoni-analytics-chatbot.hf.space",
    repo: "https://github.com/VarelAntoni/AI-Data-Analytics-Chatbot",
    metrics: [
      { value: "10/10", label: "Evaluation Pass Rate" },
      { value: "100%", label: "SQL Injection Defense" },
      { value: "100%", label: "RAG Hit Rate@3" },
      { value: "20,000", label: "PostgreSQL Rows" }
    ],
    details: {
      problem: "Operational and finance teams needed to query structured transaction databases, ad-hoc CSV/Excel files, and internal SOP PDFs in plain language without writing SQL or risking unsafe LLM-generated queries.",
      architecture: "Built a stateful LangChain + LangGraph agent (plan -> docs -> execute -> judge -> replan -> finalize) routing across Supabase PostgreSQL, DuckDB (CSV/XLSX/Sheets), and ChromaDB with all-MiniLM-L6-v2 local embeddings plus Gemini Vision fallback for image-heavy PDF pages. Enforced schema introspection and read-only SQL guardrails (SELECT-only allowlist, table allowlist, and regex checks).",
      outcome: "Passed 10/10 comprehensive benchmark cases with 100% SQL execution accuracy, 100% SQL injection defense, and 100% RAG Hit Rate@3 (MRR 0.9), deployed across AWS Amplify (frontend) and Hugging Face Spaces (backend) with auto-generated Plotly visualizations."
    }
  },
  {
    slug: "warp",
    title: "Warga Aduan Real-time dan Percaya (WARP)",
    thumb: "/assets/projects/warp.png",
    category: "Computer Vision • FastAPI • LangGraph",
    role: "Team Lead & Machine Learning Engineer (Team of 3)",
    timeline: "2025 - 2026 • COMPFEST 17 Finalist",
    desc: "COMPFEST 17 Finalist web app using custom YOLOv9m (89.47% mAP50), FastAPI + Docker, structured Gemini JSON outputs, Nominatim geocoding, and a LangGraph agent checking nearby Supabase reports to escalate urgent issues.",
    tech: ["Python", "FastAPI", "YOLOv9m", "LangChain", "LangGraph", "Gemini API", "React", "Supabase", "Docker"],
    demo: "https://warp-application.vercel.app/",
    repo: "https://github.com/VarelAntoni/Warp",
    metrics: [
      { value: "89.47%", label: "YOLOv9m mAP@50" },
      { value: "89.90%", label: "Precision" },
      { value: "6", label: "Damage Classes" },
      { value: "Finalist", label: "COMPFEST 17" }
    ],
    details: {
      problem: "Public facility damage reporting was slow and unstructured, making it hard for citizens to submit accurate descriptions and locations or for authorities to spot repeated complaints at the same spot.",
      architecture: "Balanced a 6-class Roboflow dataset (500 samples/class) and trained YOLOv9m (imgsz 768, 50 epochs). Refactored legacy Node.js and Flask services into a unified FastAPI + Docker backend with OpenStreetMap Nominatim reverse geocoding and a LangGraph agent querying nearby Supabase reports (~500m radius) to escalate crowd-verified urgency via structured Gemini JSON outputs.",
      outcome: "Achieved 89.47% mAP@50, shipped live on Vercel and Hugging Face Spaces, and advanced as a Finalist in the COMPFEST 17 AI Innovation Challenge."
    }
  },
  {
    slug: "palm-fruit-yolo11-pear",
    title: "Palm Fruit Quality Grading: YOLO11 vs YOLO11-Pear",
    thumb: "/assets/projects/palm_yolo11_pear.png",
    category: "Research Project • PyTorch Architecture",
    role: "AI & Computer Vision Researcher (Undergraduate Thesis)",
    timeline: "2025 • Universitas Brawijaya",
    desc: "Undergraduate thesis modifying yolo11m in PyTorch with C2PSS attention, DySample upsampling, and a 160x160 auxiliary P2 head via forward hooks across 4,728 images (98.76% mAP50, 81.39% mAP50-95 at epoch 200).",
    tech: ["Python", "PyTorch", "YOLO11", "Roboflow", "OpenCV", "Pandas"],
    demo: "https://j-ptiik.ub.ac.id/index.php/j-ptiik/article/view/15977",
    repo: "",
    metrics: [
      { value: "98.76%", label: "mAP@50 (Epoch 200)" },
      { value: "81.39%", label: "mAP@50-95" },
      { value: "97.62%", label: "F1-Score" },
      { value: "4,728", label: "Annotated Images" }
    ],
    details: {
      problem: "Oil palm fresh fruit bunches on plantations are frequently occluded by fronds and vary in scale, making ripeness grading across 5 maturity stages challenging for off-the-shelf detectors.",
      architecture: "Curated 4,728 images across 5 ripeness classes (Immature, Partially Ripe, Fully Ripe, Over Ripe, Decayed) in Roboflow. Modified yolo11m in PyTorch by injecting C2PSS channel-spatial attention, replacing static nn.Upsample with dynamic DySample (PixelShuffle), and attaching a 160x160 auxiliary P2 head via forward hooks. Benchmarked 100, 200, and 300 epochs on an NVIDIA Quadro RTX 8000.",
      outcome: "Both models peaked at epoch 200 before early overfitting at epoch 300. YOLO11-Pear gained +0.22% mAP50-95 (81.39% vs 81.17%) and produced higher confidence with fewer missed partially occluded bunches."
    }
  },
  {
    slug: "tv-assembly-cycle-time",
    title: "TV Assembly Line Cycle-Time Monitoring",
    thumb: "/assets/projects/tv_assembly.png",
    category: "CADIT Consultants Asia • Industrial R&D",
    role: "Computer Vision Engineer Intern",
    timeline: "Dec 2025 • CADIT R&D PoC",
    desc: "Containerized Flask + Docker Compose PoC combining YOLO11n-Pose, a custom YOLO TV detector, and a 3-ROI state machine to measure live assembly cycle time over CCTV.",
    tech: ["Python", "PyTorch", "YOLO11n-Pose", "OpenCV", "Flask", "Docker"],
    demo: "",
    repo: "",
    metrics: [
      { value: "3-ROI", label: "State Machine" },
      { value: "17", label: "Pose Keypoints" },
      { value: "Local", label: "Docker CPU Inference" },
      { value: "Real-Time", label: "Cycle & Transition Timer" }
    ],
    details: {
      problem: "Manual timing of TV assembly stations and conveyor transitions on factory floors is error-prone and difficult to monitor continuously.",
      architecture: "Combined YOLO11n-Pose (17 COCO keypoints) with a custom-trained YOLO TV detector (best.pt) and a 3-ROI state machine (WORKSTATION, BTN, MOVING) in OpenCV to log QUEUEING, ASSEMBLY, and MOVING states. Served auto-reconnecting MJPEG CCTV inference via Flask and containerized the CPU pipeline with Docker Compose.",
      outcome: "Delivered real-time assembly duration and transition telemetry in a local web interface (localhost:5001) while keeping factory CCTV footage completely on-premise."
    }
  },
  {
    slug: "early-detection-cow-lameness",
    title: "Early Detection of Cow Lameness (AI-Based Monitoring)",
    thumb: "/assets/projects/cow_lameness_result.png",
    category: "CADIT Consultants Asia • Computer Vision",
    role: "Computer Vision Engineer Intern",
    timeline: "2025 - 2026 • CADIT R&D",
    desc: "Engineered at CADIT Consultants Asia: Spatio-temporal deep learning combining YOLOv11-Pose (20 keypoints), Dense Optical Flow, and Bi-LSTM over 40-frame windows with 95.68% accuracy across 301 sequences.",
    tech: ["Python", "PyTorch", "YOLOv11-Pose", "Bi-LSTM", "OpenCV", "Roboflow"],
    demo: "",
    repo: "https://github.com/VarelAntoni/Early-Detection-of-Cow-Lameness",
    metrics: [
      { value: "95.68%", label: "Test Accuracy" },
      { value: "301", label: "Test Sequences" },
      { value: "20", label: "Cow Keypoints" },
      { value: "4", label: "Severity Classes" }
    ],
    details: {
      problem: "Early cattle lameness detection typically depends on fragile, expensive wearable sensors, whereas static single-frame images cannot capture gait asymmetry.",
      architecture: "Annotated 2,500 cow frames (20 anatomical keypoints) in Roboflow to train YOLOv11-Pose, extracted bounding-box-normalized Dense Optical Flow (Farneback) velocity vectors at each joint, and trained a 1-layer Bidirectional LSTM (LayerNorm + Dropout 0.4) over 40-frame sliding windows.",
      outcome: "Classified Healthy, Mild, Moderate, and Severe lameness with 95.68% test accuracy across 301 sequences using standard camera video."
    }
  },
  {
    slug: "short-video-food-recommender",
    title: "Short-Video Food Recommender System",
    thumb: "/assets/projects/food_recommender.png",
    category: "Recommender Systems • Deep Learning",
    role: "ML Engineer",
    timeline: "2025",
    desc: "'For You Page'-style food ordering platform powered by a hybrid recommender system achieving 0.98 AUC and 97% preference prediction accuracy.",
    tech: ["Python", "Recommender Systems", "Deep Learning", "TensorFlow", "FastAPI"],
    demo: "https://drive.google.com/file/d/1Y1NsAsONjWcMM15Gwr2Npu6QwilvOBwv/view?usp=sharing",
    repo: "https://github.com/YusufLeoR/sistem-rekomendasi_mie-ayam-rohimah/tree/main",
    metrics: [
      { value: "0.98", label: "AUC Score" },
      { value: "97%", label: "Preference Accuracy" }
    ],
    details: {
      problem: "Standard menu lists lack personalization and engagement compared to short-video discovery feeds.",
      architecture: "Built a hybrid deep learning recommender combining user interaction signals and item features, served through a FastAPI backend.",
      outcome: "Achieved 0.98 AUC and 97% preference prediction accuracy in offline evaluation."
    }
  },
  {
    slug: "ai-knowledge-continuity-assistant",
    title: "AI Knowledge Continuity Assistant",
    thumb: "/assets/projects/get_to_know.png",
    category: "LLM • RAG • Vector Search",
    role: "AI Engineer (Solo)",
    timeline: "2025",
    desc: "Interactive conversational assistant web app letting recruiters query candidate background, metrics, and experience in real time with cited grounding.",
    tech: ["Python", "LangChain", "Gemini API", "FAISS", "Streamlit", "RAG"],
    demo: "https://gettoknowvarel.streamlit.app/",
    repo: "https://github.com/VarelAntoni/machine_learning_project/tree/main/chat_cv",
    metrics: [
      { value: "<1s", label: "Query Latency" },
      { value: "FAISS", label: "Vector Index" }
    ],
    details: {
      problem: "Recruiters spend time manually scanning static PDF resumes without being able to query specific project context interactively.",
      architecture: "Built a LangChain RAG pipeline backed by FAISS vector search and Google Gemini API, deployed on Streamlit with prompt grounding.",
      outcome: "Enabled real-time Q&A over candidate projects and experience with cited source grounding."
    }
  },
  {
    slug: "baby-position-safety-detection",
    title: "Baby Position Safety Detection (YOLOv9)",
    thumb: "/assets/projects/bod.png",
    category: "Computer Vision • Safety AI",
    role: "Data Scientist Intern (PT Telkom Indonesia)",
    timeline: "May 2025 - Aug 2025",
    desc: "Custom YOLOv9 model detecting baby positions (sleeping, standing, near bed edge) under variable lighting conditions for child safety monitoring.",
    tech: ["Python", "YOLOv9", "Roboflow", "CVAT", "PyTorch"],
    demo: "",
    repo: "https://github.com/VarelAntoni/machine_learning_project/tree/main/baby_object_detection",
    metrics: [
      { value: "3", label: "Posture Classes" },
      { value: "YOLOv9", label: "Custom Detector" }
    ],
    details: {
      problem: "Automated infant safety monitoring requires reliable detection of risky postures such as standing or moving near bed edges under varying lighting.",
      architecture: "Annotated infant posture datasets using CVAT and Roboflow, and trained a custom YOLOv9 detector in PyTorch.",
      outcome: "Delivered a working posture detection model for automated safety monitoring."
    }
  },
  {
    slug: "personal-color-detector",
    title: "Personal Color Detector (DBS Capstone)",
    thumb: "/assets/projects/dbs.png",
    category: "Coding Camp 2025 DBS • ML Cohort",
    role: "Machine Learning Engineer Cohort",
    timeline: "Feb 2025 - Jun 2025",
    desc: "Capstone project at Coding Camp by DBS Foundation as Machine Learning Engineer Cohort. CNN-based classification model identifying facial color tones to provide styling recommendations, deployed as an interactive dashboard.",
    tech: ["Python", "CNN", "Streamlit", "Computer Vision", "TensorFlow"],
    demo: "https://color-tone-detector.vercel.app/home",
    repo: "https://github.com/Capstone-Coding-Camp-CC25-CF139",
    metrics: [
      { value: "CNN", label: "TensorFlow Classifier" },
      { value: "Live", label: "Vercel Deployment" }
    ],
    details: {
      problem: "Users often struggle to identify their seasonal skin undertone and matching color palettes without manual stylist consultations.",
      architecture: "Trained a TensorFlow CNN image classification model on facial tone datasets and integrated it into an interactive web interface.",
      outcome: "Deployed as the final capstone product for the DBS Foundation x Dicoding Machine Learning Engineer Cohort."
    }
  },
  {
    slug: "heart-disease-prediction",
    title: "Heart Disease Prediction Dashboard",
    thumb: "/assets/projects/hdp.png",
    category: "Machine Learning • Diagnostics",
    role: "ML Engineer (DQLab Capstone)",
    timeline: "Oct 2024 - Dec 2024",
    desc: "Supervised classification model with hyperparameter tuning, deployed via an interactive diagnostics dashboard with full feature interpretability.",
    tech: ["Python", "Machine Learning", "Streamlit", "Scikit-Learn"],
    demo: "https://varelantoni-dashboard.streamlit.app/heart_disease_prediction",
    repo: "https://github.com/VarelAntoni/machine_learning_project/tree/main/heart_disease_prediction",
    metrics: [
      { value: "Live", label: "Streamlit Dashboard" },
      { value: "Scikit-Learn", label: "Tuned Classifier" }
    ],
    details: {
      problem: "Clinical risk screening benefits from interpretable tabular ML predictions rather than opaque black-box scores.",
      architecture: "Built and tuned supervised Scikit-Learn classification models with preprocessing pipelines and feature importance visualization in Streamlit.",
      outcome: "Deployed publicly as an interactive diagnostics dashboard for DQLab Batch 14."
    }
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
      "Engineered an AI-based monitoring system for Early Detection of Cow Lameness from 2,500 Roboflow frames (20 keypoints) and YouTube gait clips, combining YOLOv11-Pose, Dense Optical Flow (Farneback), and Bi-LSTM to achieve 95.68% test accuracy across 301 sequences.",
      "Built a containerized TV assembly cycle-time monitoring PoC using YOLO11n-Pose, custom YOLO detection, a 3-ROI state machine, Flask MJPEG streaming, and Docker Compose.",
      "Annotated maritime worker safety datasets in CVAT and benchmarked lightweight classification models (MobileNetV1/V2, SqueezeNet, NanoDet, YOLO11n-cls) for ship-vs-dock scene classification."
    ],
    metrics: ["95.68% Cow Lameness Accuracy", "Dockerized TV Assembly PoC", "5-Model Edge CV Benchmark"],
    tools: ["Python", "PyTorch", "YOLOv11-Pose", "Bi-LSTM", "Optical Flow", "CVAT", "Flask", "OpenCV", "Docker", "Roboflow"]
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
    tools: ["Excel", "MySQL", "Python", "Pandas", "Google Colab", "Scikit-Learn"]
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
