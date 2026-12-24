export const portfolioConfig = {
  // ==========================================
  // HERO SECTION
  // ==========================================
  hero: {
    title: "Building Production-Grade AI Systems That Scale Across Enterprises",
    subtitle: "Senior AI Engineer with 7+ years of total experience (5+ in AI/ML) shipping production AI across Voice AI, Agentic AI, Generative AI, and Intelligent Document Processing. Currently leading Penny, the Heart & Paw AI voice assistant built on LiveKit and Genesys Cloud CX for a 30-clinic US veterinary chain (~360,000 calls/year) — now live in production at 5 clinic locations.",
    avatarUrl: "/vijai_profile.png",
    githubAvatarUrl: "/vijai_profile.png",
  },

  // ==========================================
  // ABOUT SECTION
  // ==========================================
  about: {
    paragraphs: [
      "As a Senior AI Engineer with 7+ years of total experience (5+ years in AI and ML), I specialize in shipping production-grade AI systems for enterprise clients across Voice AI, Agentic AI, Generative AI, and Intelligent Document Processing (IDP). My focus is bridging cutting-edge models with resilient, low-latency production engineering.",
      "Currently, I lead the end-to-end design and development of Penny, the AI Voice Assistant for Heart and Paw — a 30-clinic US veterinary chain handling ~360,000 inbound calls/year. Built on LiveKit Agents and Genesys Cloud CX (with Deepgram Nova-3 STT, GPT-4.1 mini LLM, Cartesia Sonic 3 TTS, and LiveKit turn detection) integrated with Vetspire EHR, Penny is now live in production at 5 clinic locations with phased rollout to the remaining clinics underway.",
      "Previously, I owned end-to-end production delivery of Ingram Micro and BelleTire invoice automation (90% and 93.4% extraction accuracy at 10–11s/page), followed by a structured knowledge transition to the TruCap team. I also build multi-agent systems with LangGraph, CrewAI, AutoGen, and MCP across frontier and open-source models, and am seeking a remote senior role in Agentic AI and Voice AI."
    ]
  },

  // ==========================================
  // SKILLS SECTION
  // ==========================================
  skills: [
    {
      categoryName: "Voice AI & Telephony Engineering",
      iconName: "Mic",
      items: [
        "LiveKit Agents",
        "Genesys Cloud CX",
        "Deepgram Nova-3 (STT)",
        "Cartesia Sonic 3 (TTS)",
        "LiveKit Turn Detection",
        "ElevenLabs",
        "VAPI",
        "Retell AI",
        "Dialogflow CX",
        "Gemini Live",
        "Telephony Integration"
      ]
    },
    {
      categoryName: "Agentic AI & Multi-Agent Systems",
      iconName: "Bot",
      items: [
        "LangGraph",
        "CrewAI",
        "AutoGen",
        "OpenAI Agents SDK",
        "Model Context Protocol (MCP)",
        "n8n",
        "LangChain",
        "Agentic RAG",
        "Prompt Engineering",
        "Context Engineering"
      ]
    },
    {
      categoryName: "Frontier & Open Source Models",
      iconName: "Brain",
      items: [
        "GPT-4.1 mini",
        "GPT-4o / GPT-4",
        "Google Gemini",
        "Anthropic Claude",
        "Llama 3.x",
        "Mistral",
        "Qwen",
        "Kimi",
        "DeepSeek",
        "Hugging Face Hub",
        "Ollama",
        "Groq"
      ]
    },
    {
      categoryName: "GenAI, NLP & Data Science",
      iconName: "Database",
      items: [
        "LLMs & RAG",
        "Transformers & BERT",
        "Named Entity Recognition (NER)",
        "Intelligent Document Processing",
        "Elasticsearch & Kibana",
        "Pandas & NumPy",
        "Scikit-Learn",
        "TensorFlow & Keras",
        "SQL & MySQL",
        "R",
        "Power BI & Tableau"
      ]
    },
    {
      categoryName: "Backend, Cloud & Microservices",
      iconName: "Server",
      items: [
        "Python",
        "Flask",
        "FastAPI",
        "Django REST",
        "GCP Cloud Run",
        "Cloud Firestore",
        "Cloud Scheduler",
        "GCP Secret Manager",
        "Artifact Registry & VPC",
        "AWS & Azure",
        "Vetspire GraphQL & REST"
      ]
    },
    {
      categoryName: "IDEs & Developer Tools",
      iconName: "Component",
      items: [
        "Cursor",
        "Windsurf",
        "VS Code",
        "PyCharm",
        "Jupyter & Google Colab",
        "GitHub",
        "Postman",
        "React.js & Vite",
        "Streamlit"
      ]
    }
  ],

  // ==========================================
  // EXPERIENCE SECTION
  // ==========================================
  experience: [
    {
      role: "Senior AI Engineer",
      company: "Datamatics (AI COE)",
      location: "Pondicherry",
      duration: "04/2022 - Present",
      bullets: [
        "Penny — AI Voice Assistant for Heart & Paw (Live in Production): Leading end-to-end design and development of Penny for a 30-clinic US veterinary chain (~360,000 inbound calls/year). Live in production at 5 clinic locations, handling real customer calls; phased rollout to the remaining clinics continues.",
        "End-to-End Autonomous Call Handling: Automatic caller ID by phone number, personalized greetings, new customer & pet registration, real-time availability checks, wellness & sick-care booking, rescheduling, cancellation, retrieval of customer/pet/appointment details, and general clinic info (services, hours, location).",
        "Natural Conversation & Smart Routing: Engineered human-like conversation with contextual understanding, empathy, natural interruption handling, business-hours & after-hours call handling, and intelligent routing to the front-desk team when human intervention is needed.",
        "LiveKit + Genesys Cloud CX Architecture: Integrated with Genesys Cloud CX and Vetspire; re-platformed from a Google stack (Dialogflow CX and Gemini Live) to LiveKit, with Deepgram Nova-3 (STT), GPT-4.1 mini (LLM), Cartesia Sonic 3 (TTS), and LiveKit turn detection. Evaluated VAPI and ElevenLabs; originally built backend on GCP (Cloud Run webhook, Secret Manager, VPC networking).",
        "Ingram Micro & BelleTire Invoice Automation (AI COE): Led end-to-end production ownership, achieving 90% extraction accuracy (Ingram Micro) and 93.4% (BelleTire) with 10–11s average end-to-end latency per page. Managed multiple live pipelines to SLA via Django REST APIs on Azure & GCP VMs.",
        "Full AI/ML Lifecycle & Knowledge Transition: Drove data ingestion, preprocessing, evaluation, prompt engineering, deployment, monitoring, and continuous improvement; completed structured knowledge transition of both projects to the TruCap team.",
        "Other Enterprise Deliveries: NER (ADB), Image Classification (UHG & Star Health), Receipt Extraction, Photo Matching, Resume Data Extraction, Trepp Field Extraction, Web Scraper (Fiercepharma), TruAI GPT R&D, Trepp Newsfeed, Resume AI, Azure OpenAI GPT-4 Integration (XPO), TruAI Voltas, IDFC First Bank, CCH-ARM, MCC."
      ],
      tech: [
        "LiveKit",
        "Genesys Cloud CX",
        "Deepgram Nova-3",
        "GPT-4.1 mini",
        "Cartesia Sonic 3",
        "LiveKit Turn Detector",
        "Dialogflow CX",
        "Gemini Live",
        "GCP Cloud Run",
        "Vetspire GraphQL & REST",
        "Django REST",
        "Azure & GCP VMs"
      ]
    },
    {
      role: "Data Science Intern",
      company: "Innodatatics",
      location: "Hyderabad",
      duration: "10/2021 - 04/2022",
      bullets: [
        "Built and deployed a career-transition recommendation engine using collaborative and content-based filtering, reaching 85% accuracy.",
        "Optimized entity extraction from medical journals using NLP and domain-specific models (med7, SpaCy, Tika, Pdfminer)."
      ],
      tech: ["Python", "Scikit-Learn", "TensorFlow", "Streamlit", "NLP (med7, SpaCy)", "Tika", "Pdfminer"]
    },
    {
      role: "Associate (Medical Summarizer)",
      company: "Aosta Software Technologies",
      location: "Chennai",
      duration: "06/2021 - 08/2021",
      bullets: [
        "Summarized complex medical records for legal experts using AI, ML, and NLP, with a focus on accuracy and contextual relevance."
      ],
      tech: ["Python", "SQL", "AI/ML", "NLP"]
    },
    {
      role: "Medical Record Analyst",
      company: "Rapid Care Transcription",
      location: "Pondicherry",
      duration: "04/2018 - 05/2021",
      bullets: [
        "Analyzed medical records for US healthcare providers and legal investigations, improving reporting quality with SQL and visualization tools."
      ],
      tech: ["SQL", "Data Visualization", "Healthcare Analytics"]
    }
  ],

  // ==========================================
  // CERTIFICATIONS & AWARDS & EDUCATION
  // ==========================================
  certifications: [
    {
      title: "AI Voice Agents: Automation with Vapi, ElevenLabs, n8n & MCP (Udemy)",
      url: "https://ude.my/UC-13dd4886-3b43-47a5-8875-453f8e0aadc3"
    },
    {
      title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents (Udemy)",
      url: "https://ude.my/UC-e61f0c78-9978-4596-a409-ff4780227fd5"
    },
    {
      title: "AI Engineer Agentic Track: The Complete Agent and MCP Course (Udemy)",
      url: "https://ude.my/UC-c9fe4416-e664-4b13-8ceb-1b3736df6c8a"
    },
    {
      title: "MCP Masterclass: Complete Guide to MCP in Python (Udemy)",
      url: "https://ude.my/UC-cf555c4a-56f8-46d8-b7f4-da1c788f4ec5"
    },
    "Data Science Certification Programme (Panasonic CareerEx & 360DigiTMG)",
    "Machine Learning with Python (IBM & 360DigiTMG)",
    "IBM Data Science and Deep Learning Fundamentals Series",
    "Google Analytics for Beginners (Google Analytics Academy)",
    "Cloud Learning: AWS DevOps, Azure DevOps, Docker (Datamatics Internal L&D)"
  ],
  awards: [
    "L&D Trainer Felicitation, Certificate of Appreciation — Datamatics (2024 & 2025)",
    "Spot Individual Award — Datamatics (2023 & 2024)"
  ],
  education: [
    {
      degree: "B.Tech in Biotechnology",
      institution: "Shri Andal Alagar College of Engineering, Anna University",
      period: "2017",
      grade: null
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Mutharaiyar HR Sec School, Pondicherry",
      period: "2013",
      grade: null
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Indira Gandhi Govt HR Sec School, Pondicherry",
      period: "2011",
      grade: null
    }
  ],

  // ==========================================
  // CONTACT SECTION
  // ==========================================
  contact: {
    email: "vijaibt1@gmail.com",
    phone: "+918825947952",
    phoneDisplay: "+91 8825947952",
    location: "Pondicherry, India",
    githubUrl: "https://github.com/VijaiVenkatesan",
    linkedinUrl: "https://www.linkedin.com/in/vijai-v-2b89841a3/",
    portfolioLiveUrl: "https://vijai-ai-portfolio.vercel.app",
    footerMessage: "Seeking a remote senior role in Agentic AI and Voice AI. Open to discussing LiveKit voice agents, multi-agent LLM architectures, or enterprise AI systems."
  },

  // ==========================================
  // PROJECTS SECTION
  // ==========================================
  projects: [
    {
      id: "heart-and-paw",
      title: "Penny — Heart & Paw AI Voice Assistant",
      problem: "A 30-clinic US veterinary chain handles ~360,000 inbound calls/year, straining front-desk teams with appointment booking, rescheduling, cancellations, and routine clinic inquiries.",
      abstract: "Production AI voice assistant built on LiveKit Agents and Genesys Cloud CX, powered by Deepgram Nova-3 (STT), GPT-4.1 mini (LLM), Cartesia Sonic 3 (TTS), and LiveKit turn detection, integrated with Vetspire EHR. Live in production at 5 clinic locations.",
      status: "Live in Production (5 Clinics) • ~360K Calls/Yr",
      stack: [
        "LiveKit Agents",
        "Genesys Cloud CX",
        "Deepgram Nova-3",
        "GPT-4.1 mini",
        "Cartesia Sonic 3",
        "LiveKit Turn Detection",
        "Vetspire GraphQL & REST",
        "Dialogflow CX & Gemini Live (v1)",
        "GCP Cloud Run"
      ],
      github: null,
      live: null,
      readme: `> **Production AI Voice Assistant ("Penny") for Heart and Paw, a 30-clinic US veterinary chain.**
> Designed for **~360,000 inbound calls/year** and **now live in production at 5 clinic locations**; phased rollout to the remaining clinics continues.

## 🎙️ Production Voice Architecture
\`\`\`text
┌──────────────────────────────────────────────────────────────────────────────┐
│                  PENNY — HEART & PAW VOICE AI ARCHITECTURE                   │
│                                                                              │
│    GENESYS CLOUD CX                     LIVEKIT VOICE AGENT PIPELINE         │
│  ┌────────────────────────┐           ┌──────────────────────────────────┐   │
│  │ Inbound Caller (~360K) │ ────────► │ LiveKit Agents + Turn Detection  │   │
│  │ • Caller ID Lookup     │           │ • STT: Deepgram Nova-3           │   │
│  │ • Business/After-Hours │           │ • LLM: GPT-4.1 mini              │   │
│  │ • Front-Desk Escalation│           │ • TTS: Cartesia Sonic 3          │   │
│  └────────────────────────┘           └────────────────┬─────────────────┘   │
│                                                        │ Tool Calls          │
│                                                        ▼                     │
│                                       ┌──────────────────────────────────┐   │
│                                       │ VETSPIRE EHR INTEGRATION         │   │
│                                       │ • Real-Time Slot Discovery       │   │
│                                       │ • Wellness & Sick-Care Booking   │   │
│                                       │ • Reschedule / Cancel / Lookup   │   │
│                                       │ • New Client & Pet Registration  │   │
│                                       └──────────────────────────────────┘   │
│                                                                              │
│  Earlier Stack (v1): Dialogflow CX, Gemini Live, GCP Cloud Run, Secret Mgr  │
└──────────────────────────────────────────────────────────────────────────────┘
\`\`\`

### ⚡ Key Capabilities & Engineering Highlights
*   **End-to-End Call Automation**: Automatic caller identification by phone number, personalized greetings, new customer and pet registration, real-time availability checks, wellness & sick-care booking, rescheduling, cancellation, retrieval of active appointment details, and general clinic FAQs (services, hours, location).
*   **Natural, Empathetic Conversation**: Contextual understanding and empathy, natural interruption handling via LiveKit turn detection, business-hours vs. after-hours handling, and intelligent routing to the front-desk team when human assistance is required.
*   **Architecture Evolution & Platform Evaluation**: Re-platformed from a Google stack (Dialogflow CX, Gemini Live, GCP Cloud Run webhook, Secret Manager, VPC networking) to **LiveKit + Genesys Cloud CX** with Deepgram Nova-3, GPT-4.1 mini, and Cartesia Sonic 3 after evaluating VAPI and ElevenLabs.
*   **Production Rollout**: Successfully deployed to production at 5 clinic locations, handling live customer calls smoothly as phased rollout continues across the remaining clinics.`
    },
    {
      id: "medisure",
      title: "MediSure AI (formerly ClaimIQ) - Healthcare AI Platform",
      problem: "Insurance claims processing and medical underwriting are hampered by manual, error-prone document reviews.",
      abstract: "Enterprise healthcare AI platform for insurance claims processing, built on a 5-agent LangGraph pipeline with JWT authentication and OCR review; deployed on Render and Cloudflare Pages.",
      status: "Live Application • 5-Agent LangGraph",
      stack: ["Python 3.11", "LangGraph", "Llama-3.3-70b", "Llama-4-Vision", "FastAPI", "ChromaDB", "JWT Auth", "React"],
      github: "https://github.com/VijaiVenkatesan/medisure-ai-platform",
      live: "https://medisure-ai-platform.pages.dev/",
      readme: `> Enterprise healthcare AI platform for insurance claims processing, medical document intelligence, clinical decision support, and medical underwriting. Built on a **5-agent LangGraph pipeline** with **JWT authentication** and **OCR review**; deployed on **Render** and **Cloudflare Pages**.

## Platform Architecture
\`\`\`text
┌──────────────────────────────────────────────────────────────────────────┐
│                        MEDISURE AI PLATFORM v2.0                         │
│                                                                           │
│  CLOUDFLARE PAGES (React)  RENDER.COM (FastAPI + Python 3.11 + JWT)      │
│  medisure-ai-platform      ─►  medisure-api-vyx1.onrender.com            │
│     │                      ┌────┴────────────────────────────────────┐    │
│     │                      │           GROQ AI CLOUD                 │    │
│     │                      │  llama-3.3-70b-versatile  (reasoning)   │    │
│     │                      │  llama-4-scout-17b        (vision OCR)  │    │
│     │                      └─────────────────────────────────────────┘    │
│     │                           │                                         │
│     │                      ┌────┴───────────┐   ┌────────────────────┐   │
│     │                      │  SQLite / PG   │   │  ChromaDB (RAG)    │   │
│     │                      └────────────────┘   └────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────┘
\`\`\`

### Phase 1 — 5-Agent Insurance Claims Pipeline
\`\`\`text
 UPLOAD PDF/IMAGE
      │
      ▼
 OCR Node 
  Digital PDF → pypdf text layer
  Scanned PDF → Groq Vision (llama-4-scout)
      │
      ▼
 Extraction Agent (llama-3.3-70b-versatile)
      │
      ▼
 Validation Agent (rule-based, no LLM call)
      │
      ▼
 Policy Agent (ChromaDB RAG + llama-3.3-70b)
      │
      ▼
 Fraud Agent (rule-based + llama-3.1-8b)
      │
      ├── score ≥ 0.90 ──► AUTO REJECT
      ├── score ≥ 0.75 ──► HITL REVIEW
      ▼
 Decision Agent 
  Auto-approve: low risk + amount ≤ ₹50,000
\`\`\`

### Phase 2 — Medical Document Intelligence
*   **Medical Summarization:** Discharge summaries, OPD, lab, prescription → structured clinical summary.
*   **ICD-10 Auto-Coding:** Clinical text → ICD-10 codes with confidence.
*   **SOAP Transcription:** Dictation audio → structured SOAP note via Groq Whisper.

### Phase 3 — Clinical Decision Support & Underwriting
*   **Medical Underwriting:** Risk classes, Premium loading %, specific exclusions.
*   **Clinical Support:** Differential diagnoses ranked by probability, Drug Interactions, Risk Stratification.`
    },
    {
      id: "competitor",
      title: "Real-Time Competitor Intelligence AI",
      problem: "Curating exhaustive market and competitor intelligence demands navigating highly fragmented data streams.",
      abstract: "Open-source, real-time competitor intelligence tool built with Streamlit, LangChain, and Groq, synthesizing 9 live data sources in under 30 seconds.",
      status: "Live Application • 9 Real-Time Data Sources",
      stack: ["Python", "Streamlit", "Groq API", "LangChain", "yfinance", "ThreadPoolExecutor"],
      github: "https://github.com/VijaiVenkatesan/real-time-competitor-intelligence-ai",
      live: "https://real-time-competitor-intelligence-ai.streamlit.app",
      readme: `> Autonomous market research powered by **9 real-time free data sources** + AI synthesis. 
> Supports **Indian (NSE/BSE) and global companies** — 100% free, zero paid APIs required.

## 📡 Data Sources — Parallel Executed
| Source | What It Provides | Key Needed |
|--------|-----------------|-----------|
| 📈 **Financials** | Stock price, market cap, P/E, 52W high/low | ❌ None |
| 📰 **Google News** | Latest articles + keyword sentiment scoring | ❌ None |
| 📊 **Google Trends**| Search interest (0–100), trend direction | ❌ None |
| 💻 **GitHub API** | Tech stack, stars, repos, commit activity | ❌ None |
| 📋 **SEC Edgar** | 10-K / 10-Q filings with direct links | ❌ None |
| 🚀 **Product Hunt** | Product launches, upvotes, community traction | ❌ None |
| 🏢 **Wikipedia** | Founded year, HQ, funding mentions | ❌ None |

## ⚙️ Architectural Flow
\`\`\`text
  User inputs company name
          │
          ▼
  ┌─────────────────────────────────────────────┐
  │  9 scrapers run in parallel (6 threads)     │
  │  Timeout: 60s total, each source independent│
  └─────────────────────────────────────────────┘
          │
          ▼
  ┌─────────────────────────────────────────────┐
  │  Context builder: raw JSON → structured     │
  │  markdown, trimmed to ~3,500 chars/section  │
  └─────────────────────────────────────────────┘
          │
          ▼
  ┌─────────────────────────────────────────────┐
  │  Groq AI: 7 sequential context calls        │
  │  1.5s enforced delay to bypass rate-limits  │
  └─────────────────────────────────────────────┘
          │
          ▼
  8-tab Streamlit dashboard + JSON export
\`\`\`

## 🧠 AI Models (Groq Cloud)
*   **Default:** \`llama-3.1-8b-instant\` (Lightning fast, reliable structured outputs)
*   **Reasoning:** \`llama-3.3-70b-versatile\` (Higher analytical quality)`
    },
    {
      id: "presentation",
      title: "Enterprise AI Presentation Architect",
      problem: "Generating corporate presentations that strictly adhere to rigid brand compliance is notoriously manual.",
      abstract: "Generate stunning, template-perfect PowerPoint presentations powered by AI + real-time web research.",
      status: "Live Application • Brand Compliant",
      stack: ["Python", "Streamlit", "Groq API", "python-pptx", "DuckDuckGo Search", "Tesseract OCR"],
      github: "https://github.com/VijaiVenkatesan/Enterprise_AI_Presentation_Architect_App",
      live: "https://enterprise-ai-presentation-architect-app.streamlit.app",
      readme: `> **Generate stunning, template-perfect PowerPoint presentations powered by AI + real-time web research.**
> Finalized for 100% layout fidelity and strict corporate branding compliance.

### ⚛️ Presentation Architecture
*   **Gamma Atomizer (Slide Doubling)** — Logic-driven toggle to split dense slides into **Narrative + Visual** (Chart/Table) pairs, ensuring 0% layout overlap.
*   **🛡️ Corporate Branding Guard** — Strict **2.2-inch top-margin** enforcement with floor detection to protect enterprise headers, logobars, and red bars.
*   **🧠 Smart Layout Bifurcation**:
    *   **Narrative Slides**: Automatically uses the template's native "Title and Content" layouts.
    *   **Visual Insights**: Uses "Blank Layouts" for 100% sterile rendering of charts and tables.
*   **🔄 Adaptive Batching** — Segments generation into **5-slide pause/resume cycles** to prevent AI model truncation and ensure 20+ slide consistency.
*   **🖥️ 16:9 Widescreen Optimized** — Dynamic font scaling and space negotiation for modern corporate widescreen templates.

### Core Capabilities
*   **Template-Faithful Generation** — Upload a PPTX template and generate new presentations that preserve 100% of the original styling.
*   **AI Content Generation** — Powered by Groq API + Real-Time Web Research (DuckDuckGo).
*   **Intelligent Visuals**: Automated generation of Bar, Column, Line charts and fully styled consulting Tables.
*   **Notes & Subtitles**: Mandated consulting-grade subtitles and talking points for every slide.`
    },
    {
      id: "resume-agent",
      title: "Agentic AI Resume Chatbot",
      problem: "Traditional ATS resume parsing entirely fails to capture the nuance of technical impact and context.",
      abstract: "Interactive, Agentic AI-driven retrieval system operating over structured career data to semantically query profiles.",
      status: "Live Application • Agentic RAG",
      stack: ["Agentic AI", "Model Context Protocol (MCP)", "RAG", "Groq API", "Streamlit"],
      github: "https://github.com/VijaiVenkatesan/Agentic_AI_Resume_Chatbot",
      live: "https://agentic-ai-resume-chatbot.streamlit.app",
      readme: `> Built with ❤️ using Agentic AI + MCP + RAG + Groq

### 🛠️ Core Capabilities
*   **Agentic Search:** A fully autonomous reasoning loop allowing recruiters to natively query technical experiences rather than searching for exact keywords.
*   **Retrieval-Augmented Generation (RAG):** Under-the-hood vectorization of complete career pathways, ensuring hallucination-free career tracking.
*   **Streaming Inference:** Blazing fast conversational feedback hosted entirely on Streamlit Cloud utilizing Groq's high-speed Llama variants.
*   **Context Grounding:** The model refuses to extrapolate skills outside the defined perimeter of the resume state structure.`
    }
  ]
};
