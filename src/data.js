// All site content lives here, so updating the portfolio never means touching layout code.

export const PROFILE = {
  name: "Kevin Patel",
  role: "AI / ML Engineer",
  focus: ["Agentic AI", "RAG & retrieval", "Applied ML", "Inference systems"],
  location: "Chicago, IL",
  email: "kevin18patel@gmail.com",
  resume: "./Kevin_Patel_Resume.pdf",
  links: {
    github: "https://github.com/kevin200010",
    linkedin: "https://www.linkedin.com/in/connect-kevin-patel/",
    medium: "https://medium.com/@kevin18patel",
    x: "https://twitter.com/kevinpatel27842",
  },
  headline: "I build AI systems that show their work.",
  lede:
    "AI/ML engineer with 5+ years shipping agentic workflows, retrieval and validation layers, " +
    "document intelligence, forecasting and real-time vision across healthcare, compliance, retail " +
    "and enterprise. I care most about the unglamorous part: grounding, evaluation, and saying so " +
    "when the data says no.",
  available: "Open to senior AI engineering roles and research collaborations",
};

export const STATS = [
  { value: "5+", label: "years shipping ML & GenAI", sub: "since 2021" },
  { value: "7.3×", label: "faster time-to-first-token", sub: "Ring Attention, 8 devices @ 32k" },
  { value: "60%", label: "less manual compliance work", sub: "CompliTru AI multi-agent platform" },
  { value: "675+", label: "companies profiled with GenAI", sub: "Westlake Chemical segmentation" },
];

export const NOW = [
  {
    org: "Curie",
    kind: "Telehealth",
    role: "Founding AI Engineer",
    since: "Jul 2026",
    blurb:
      "Evidence retrieval and patient-onboarding search for agentic healthcare assistance, with a " +
      "clinician-review-first design: every generated guidance draft is traceable to a curated source " +
      "and reaches patients only after a provider approves it.",
    tags: ["Python", "Go", "Agentic search", "Clinical evidence", "SSE"],
  },
  {
    org: "RICEFW Technologies",
    kind: "Retail AI",
    role: "Senior AI Engineer",
    since: "Mar 2026",
    blurb:
      "AI modules for a multi-tenant retail POS: invoice-to-inventory extraction, real-time produce " +
      "recognition and per-SKU replenishment forecasting, plus multi-agent RFP/RFE and ticket " +
      "intelligence services on Cloud Run.",
    tags: ["LightGBM", "Computer vision", "pgvector", "FastAPI", "GCP Cloud Run"],
  },
];

export const EXPERIENCE = [
  {
    org: "Curie",
    role: "Founding AI Engineer",
    place: "Telehealth · Remote",
    period: "Jul 2026 — Present",
    points: [
      "Building patient-onboarding search and evidence-retrieval tools, and Python/Go backend services for agentic healthcare assistance.",
      "Designed a clinician-review-first flow for preventive-care guidance: retrieve patient context, search curated recommendations, draft traceable guidance, surface it only after provider approval.",
      "Evaluated evidence sources (USPSTF, AHRQ CDS Connect, specialty-society guidelines) for provenance, licensing and US applicability; shipped streaming search-progress events for a transparent consult UI.",
    ],
  },
  {
    org: "RICEFW Technologies",
    role: "Senior AI Engineer",
    place: "Okemos, MI",
    period: "Mar 2026 — Present",
    points: [
      "Architecting tenant-specific APIs and containerized inference for retail POS intelligence: invoice ingestion, produce recognition, replenishment forecasting.",
      "Built a GenAI-assisted mapping and validation layer that turns unstructured supplier invoices into inventory records.",
      "Ran a rolling-validation demand study (LightGBM, two-stage classifier/regressor, heuristics) and showed the data couldn't yet support a model, instead of reporting artificial lift.",
      "Shipped multi-agent RFP/RFE response and ticket-intelligence services: pgvector ANN search, hybrid reranking, claim validation and human review.",
    ],
  },
  {
    org: "Global Mobility Services",
    role: "AI Engineer",
    place: "Chicago, IL",
    period: "Jan 2024 — Mar 2026",
    points: [
      "Led architecture of CompliTru AI, a multi-agent compliance investigation platform: 60% less manual work, 35% higher task success.",
      "Enterprise RAG with grounding and retrieval optimization: 40% faster responses, 30% better factual accuracy, 25% fewer hallucinations in targeted workflows.",
      "Built a real-time voice assistant on Amazon Nova Sonic / Bedrock with knowledge-base tools, deployed on EC2 + NGINX.",
      "DevOps AI for Terraform generation, fraud/risk scoring and SageMaker MLOps; Kinesis/Glue/Redshift pipelines with up to 20% better forecasts.",
    ],
  },
  {
    org: "Siemens",
    role: "ML Engineer · Capstone",
    place: "Michigan State University",
    period: "Dec 2023 — Apr 2024",
    points: [
      "Inverse DNN + mixture density network for multi-objective engineering optimization and Pareto-front prediction: 15% shorter design iterations, $220K projected loss avoided.",
    ],
  },
  {
    org: "Westlake Chemical",
    role: "Data Scientist · Capstone",
    place: "Michigan State University",
    period: "Aug 2023 — Jan 2024",
    points: [
      "GenAI-enhanced B2B customer segmentation across 675+ companies using web/PDF ingestion, embeddings, KNN and DBSCAN.",
    ],
  },
  {
    org: "VERN.ai",
    role: "AI Engineer",
    place: "East Lansing, MI",
    period: "Aug 2022 — Dec 2023",
    points: [
      "LLM + RAG + knowledge-graph client profiling; LoRA/RLHF domain adaptation evaluated on precision, recall, latency and cost.",
      "Multimodal text/audio/vision workflows and streaming analytics, with 35% higher ingestion throughput.",
    ],
  },
  {
    org: "India Meteorological Department",
    role: "Data Scientist",
    place: "India",
    period: "May 2021 — Jun 2022",
    points: [
      "Satellite/radar cloud segmentation (DBSCAN, K-Medoids) with 51% better accuracy; ARIMA/LSTM/GRU forecasts 20% better short-term.",
    ],
  },
];

// category ids: agents, research, systems, health, ml
export const COMPANIES = [
  "Curie",
  "RICEFW Technologies",
  "Global Mobility Services",
  "Siemens",
  "Westlake Chemical",
  "VERN.ai",
  "India Meteorological Department",
];

export const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "agents", label: "Agents & RAG" },
  { id: "research", label: "Research" },
  { id: "systems", label: "Systems" },
  { id: "ml", label: "Applied ML" },
];

export const PROJECTS = [
  {
    id: "dossier",
    title: "Dossier",
    kicker: "Product · in development",
    cats: ["agents", "systems"],
    metric: { value: "0", label: "facts the AI may invent" },
    summary:
      "A mobile-first career platform: keep one master profile, generate truthful role-specific resumes from it.",
    points: [
      "LLM writes wording only; titles, employers and dates are copied verbatim and every bullet carries source references.",
      "Grounding check flags unsupported numbers or claims, never silently keeps them.",
      "Chat editor proposes diffs you accept one at a time, with versioning, undo and deterministic PDF/DOCX rendering.",
    ],
    stack: ["Expo / React Native", "FastAPI", "PostgreSQL", "Claude", "WeasyPrint"],
    links: [],
    note: "Private repo, demo on request",
    feature: true,
    pipeline: [
      { label: "master profile" },
      { label: "rank records vs. JD" },
      { label: "LLM: wording only", kind: "llm" },
      { label: "assemble verbatim facts" },
      { label: "grounding check", kind: "check" },
      { label: "diff → you accept" },
    ],
  },
  {
    id: "ring",
    title: "Ring Attention × long-context RAG",
    kicker: "Research",
    cats: ["research"],
    metric: { value: "7.3×", label: "faster TTFT on 8 devices" },
    summary:
      "Does Ring Attention cut time-to-first-token for long RAG prompts? Measured on Qwen3-4B with MLX, 4k to 32k tokens.",
    points: [
      "32k-token prompt: 27.9 s → 7.4 s on 4 devices → 3.8 s on 8, with logits matching normal prefill.",
      "Zigzag sharding fixes causal load imbalance and lifts 8-device speedup from 5.0× to 7.3×.",
      "Three implementations, including real multi-process Ring Attention over mx.distributed.",
    ],
    stack: ["MLX", "Qwen3-4B", "Python", "mx.distributed"],
    links: [{ label: "Code & results", href: "https://github.com/kevin200010/ring-attention-ttft" }],
    feature: true,
  },
  {
    id: "medagent",
    title: "Medical Evidence Agent",
    kicker: "Healthcare AI",
    cats: ["agents"],
    metric: { value: "4", label: "tiers of weighted sources" },
    summary:
      "A LangGraph medical-literature assistant that asks a clarifying question when needed, then answers with citations.",
    points: [
      "Separate tools per evidence tier: PubMed, Cochrane, StatPearls, landmark trials, 16 guideline bodies, FDA labels.",
      "12 validated clinical calculators (CKD-EPI, CHA₂DS₂-VASc, Wells…) implemented from primary sources: the model never does the math.",
    ],
    stack: ["LangGraph", "LangChain", "PubMed E-utilities", "Python"],
    links: [{ label: "Code", href: "https://github.com/kevin200010/search-med-agent" }],
  },
  {
    id: "complitru",
    title: "CompliTru AI",
    kicker: "Enterprise · GMS",
    cats: ["agents", "systems"],
    metric: { value: "60%", label: "less manual compliance work" },
    summary:
      "Multi-turn agentic platform that answers compliance questions, runs cost analysis and triggers security scans.",
    points: [
      "LangGraph-orchestrated agents with tool use, tracing and evaluation; 35% higher task success.",
      "Grounded enterprise RAG: 40% faster responses, 30% better factual accuracy.",
    ],
    stack: ["LangGraph", "AWS ECS Fargate", "OpenSearch", "Langfuse", "Redis"],
    links: [],
    note: "Proprietary",
  },
  {
    id: "pii",
    title: "PII Guard",
    kicker: "Privacy tool",
    cats: ["systems", "ml"],
    metric: { value: "100%", label: "offline after setup" },
    summary:
      "A Windows sidebar that flags personal data as you type or copy it, before it reaches a chatbot or a ticket.",
    points: [
      "Two detection layers: regex fast-path plus a DeBERTa NER model (ONNX INT8) running locally.",
      "Rust keyboard and clipboard hooks stream results to a React UI as Tauri events.",
    ],
    stack: ["Rust", "Tauri", "React", "ONNX Runtime", "DeBERTa"],
    links: [{ label: "Code", href: "https://github.com/kevin200010/PII-Gaurd" }],
  },
  {
    id: "rfp",
    title: "Multi-agent RFP / RFE Copilot",
    kicker: "Enterprise · RICEFW",
    cats: ["agents"],
    metric: { value: "HITL", label: "human review before anything ships" },
    summary:
      "Supervisor plus specialist agents that parse requirements, retrieve evidence, map gaps, draft and check claims.",
    points: [
      "Hybrid reranking over lexical, embedding, metadata and business-rule signals with pgvector ANN.",
      "Claim validation and human review before anything leaves the building.",
    ],
    stack: ["LangGraph", "pgvector", "FastAPI", "GCP Cloud Run", "Pub/Sub"],
    links: [],
    note: "Proprietary",
  },
  {
    id: "civic",
    title: "Civic Pulse DPI",
    kicker: "Systems design",
    cats: ["systems"],
    metric: { value: "75%", label: "less vector RAM (int8)" },
    summary:
      "Event-driven backend that ingests, clusters and deduplicates multilingual citizen grievances at population scale.",
    points: [
      "FastAPI gateway returns 202 immediately; Kafka decouples ingestion from embedding workers.",
      "Qdrant with int8 quantization for clustering; atomic Postgres deduplication; hashed national IDs.",
    ],
    stack: ["FastAPI", "Kafka", "Qdrant", "PostgreSQL", "Docker"],
    links: [{ label: "Code", href: "https://github.com/kevin200010/civic-pulse-dpi" }],
  },
  {
    id: "voice",
    title: "Real-time voice assistant",
    kicker: "Voice AI · GMS",
    cats: ["agents", "systems"],
    metric: { value: "S2S", label: "speech-to-speech, streaming" },
    summary:
      "Bidirectional audio streaming on Amazon Nova Sonic with knowledge-base and benefits-policy tools.",
    points: [
      "WebSocket streaming server, Bedrock integration and RAG tool calls mid-conversation.",
      "Deployed on EC2 behind NGINX.",
    ],
    stack: ["Amazon Nova Sonic", "Bedrock", "TypeScript", "WebSockets"],
    links: [{ label: "Code", href: "https://github.com/kevin200010/nova-sonic-application" }],
  },
  {
    id: "siemens",
    title: "Inverse DNN for engineering design",
    kicker: "Siemens capstone",
    cats: ["ml", "research"],
    metric: { value: "$220K", label: "projected loss avoided" },
    summary:
      "Forward classifier plus inverse network and mixture density network to predict Pareto-optimal designs.",
    points: ["15% shorter design iteration cycles on a high-dimensional optimization problem."],
    stack: ["PyTorch", "Mixture Density Networks", "SciPy"],
    links: [{ label: "Code", href: "https://github.com/kevin200010/STT-890-Capstone-Siemens" }],
  },
  {
    id: "westlake",
    title: "LLM customer segmentation",
    kicker: "Westlake Chemical capstone",
    cats: ["ml", "agents"],
    metric: { value: "675+", label: "companies profiled" },
    summary:
      "Web and PDF ingestion into a RAG Q&A chain, then embedding clusters to surface high-potential B2B clients.",
    points: ["Structured company profiles feed KNN and DBSCAN segmentation."],
    stack: ["LangChain", "FAISS", "OpenAI embeddings", "DBSCAN"],
    links: [
      {
        label: "Code",
        href: "https://github.com/kevin200010/Potential-Client-Profiling-and-segmentation",
      },
    ],
  },
];

// Projects from work experience, shown after the personal ones.
PROJECTS.push(
  {
    id: "retail",
    title: "Retail POS intelligence",
    kicker: "Enterprise · RICEFW",
    cats: ["ml", "systems"],
    metric: { value: "3", label: "AI modules in one POS platform" },
    summary:
      "Supplier invoices to inventory records, real-time produce recognition, and per-SKU replenishment forecasting for a multi-tenant retail POS.",
    points: [
      "GenAI-assisted mapping and validation turns unstructured invoices into inventory records.",
      "Low-latency produce classification mapped to each tenant's catalog.",
      "Forecasting study under rolling validation showed demand was too sparse for a model to beat a zero baseline, so I reported that instead of artificial lift.",
    ],
    stack: ["LightGBM", "Computer vision", "GenAI extraction", "FastAPI", "Docker"],
    links: [],
    note: "Proprietary",
  },
  {
    id: "curie",
    title: "Clinician-in-the-loop evidence search",
    kicker: "Healthcare · Curie",
    cats: ["agents"],
    metric: { value: "1", label: "approval gate before any patient sees guidance" },
    summary:
      "Evidence retrieval and patient-onboarding search for agentic healthcare assistance, designed so physicians stay in control.",
    points: [
      "Retrieve patient context, search curated recommendations, draft guidance that traces back to its source.",
      "Assessed USPSTF, AHRQ CDS Connect and specialty-society guidance for provenance, licensing and applicability.",
      "Streaming search-progress events so clinicians see what the agent is doing.",
    ],
    stack: ["Python", "Go", "Agentic search", "SSE", "Clinical guidelines"],
    links: [],
    note: "Proprietary",
  },
  {
    id: "qlora",
    title: "LLaMA-2 QLoRA fine-tuning",
    kicker: "VERN.ai",
    cats: ["ml", "research"],
    metric: { value: "~4×", label: "less GPU memory" },
    summary:
      "An end-to-end QLoRA pipeline for LLaMA-2-7B: 4-bit frozen base weights plus small trainable low-rank adapters.",
    points: [
      "Instruction tuning with PEFT and SFT, evaluated on BLEU/ROUGE plus latency and cost.",
      "Part of broader LoRA/RLHF domain-adaptation work for client profiling.",
    ],
    stack: ["LLaMA-2-7B", "QLoRA", "PEFT", "BitsAndBytes", "PyTorch"],
    links: [
      {
        label: "Write-up",
        href: "https://medium.com/@kevin18patel/unveiling-the-power-of-language-fine-tuning-a-large-language-model-on-an-instruction-dataset-e955aa55e0fd",
      },
    ],
  },
  {
    id: "imd",
    title: "Satellite cloud segmentation",
    kicker: "India Meteorological Department",
    cats: ["ml"],
    metric: { value: "51%", label: "better segmentation accuracy" },
    summary:
      "Unsupervised segmentation of satellite and radar imagery into cloud classes, feeding short-term weather forecasts.",
    points: [
      "DBSCAN, K-Means and K-Medoids on satellite/radar data.",
      "ARIMA, LSTM and GRU forecasts, 20% better at short range.",
    ],
    stack: ["Python", "DBSCAN", "K-Medoids", "LSTM / GRU", "ARIMA"],
    links: [],
  },
);

export const RING_RESULTS = {
  tokens: "32,598-token RAG prompt",
  rows: [
    { devices: 1, zigzag: 27.92, contiguous: 27.92 },
    { devices: 2, zigzag: 15.22, contiguous: 18.19 },
    { devices: 4, zigzag: 7.42, contiguous: 10.1 },
    { devices: 8, zigzag: 3.83, contiguous: 5.63 },
  ],
};

export const WRITING = [
  {
    title: "Stop Guessing Which LLM Is Right: Let Them Decide Together",
    date: "Jan 2026",
    tags: ["LLM", "Multi-agent"],
    href: "https://medium.com/@kevin18patel/stop-guessing-which-llm-is-right-let-them-decide-together-6cb18d91e6c2",
  },
  {
    title: "Embeddings in GenAI: The Invisible Engine Powering LLMs, RAG, and Multi-Agent Systems",
    date: "Dec 2025",
    tags: ["Embeddings", "RAG"],
    href: "https://medium.com/@kevin18patel/embeddings-in-genai-the-invisible-engine-powering-llms-rag-and-multi-agent-systems-d9157ec94f26",
  },
  {
    title: "Diffusion Models and DreamBooth: Fine-Tuning Stable Diffusion with PyTorch",
    date: "Aug 2025",
    tags: ["Diffusion", "PyTorch"],
    href: "https://medium.com/@kevin18patel/diffusion-models-and-dreambooth-fine-tuning-stable-diffusion-with-pytorch-52665c9fcae5",
  },
  {
    title: "Fine-Tuning a Large Language Model on an Instruction Dataset",
    date: "Apr 2024",
    tags: ["Fine-tuning", "QLoRA"],
    href: "https://medium.com/@kevin18patel/unveiling-the-power-of-language-fine-tuning-a-large-language-model-on-an-instruction-dataset-e955aa55e0fd",
  },
  {
    title: "Intro to Hypothesis Testing",
    date: "Sep 2023",
    tags: ["Statistics"],
    href: "https://medium.com/@kevin18patel/intro-to-hypothesis-testing-dfab3f8e4c5c",
  },
];

export const COMMUNITY = [
  { year: "2024", title: "AGRI Datathon, HDSI Data Initiative", note: "Best Presentation & Visualization Award (48-hour challenge)", award: true },
  { year: "2024", title: "ODSC, Open Data Science Conference", note: "Volunteer, 3-day conference" },
  { year: "2024", title: "Liquid AI launch, MIT", note: "Launch of Liquid Foundation Models" },
  { year: "2024", title: "AI Accelerator Institute, Boston", note: "Generative AI & Computer Vision summits" },
  { year: "2024", title: "Imagination in Action, Cambridge", note: "AI founders and research leaders" },
  { year: "2024", title: "Bits and Bio", note: "AI in pharma" },
  { year: "2023", title: "IBM watsonx Meetup", note: "Generative AI in the enterprise" },
];

export const SKILLS = [
  {
    group: "Agentic AI & GenAI",
    items: ["LangGraph", "LangChain", "Tool calling", "Multi-agent orchestration", "RAG", "Hybrid reranking", "Grounded generation", "Structured extraction", "LLM evaluation", "MCP", "Bedrock / Nova Sonic", "Azure OpenAI", "OpenAI / Gemini / Claude APIs"],
  },
  {
    group: "Machine learning",
    items: ["PyTorch", "TensorFlow", "Hugging Face", "LoRA / QLoRA", "scikit-learn", "LightGBM", "XGBoost", "Forecasting", "Computer vision", "NER", "Anomaly & risk scoring"],
  },
  {
    group: "Backend & data",
    items: ["Python", "Go", "SQL", "FastAPI", "PostgreSQL", "pgvector", "Qdrant", "ChromaDB", "Kafka", "PySpark", "Docker", "Terraform", "CI/CD"],
  },
  {
    group: "Cloud",
    items: ["AWS SageMaker", "Lambda", "Kinesis", "Glue", "Redshift", "EC2", "GCP Cloud Run", "Pub/Sub", "Azure Functions", "Cosmos DB", "Blob Storage"],
  },
];

export const EDUCATION = [
  { school: "Michigan State University", degree: "Master's, Data Science" },
  { school: "Pandit Deendayal Energy University", degree: "Bachelor's, Computer Science" },
];

// Lines shown in the hero "agent trace" console.
export const TRACE = [
  { t: "plan", text: "decompose: compliance question → 3 sub-tasks" },
  { t: "tool", text: "retrieve(policy_kb, k=40) · 212 ms" },
  { t: "tool", text: "rerank(hybrid: bm25 + embed + metadata) → top 6" },
  { t: "check", text: "validate claims against sources: 6/6 grounded" },
  { t: "check", text: "unsupported metric found → flagged, not kept" },
  { t: "gate", text: "route to human review · awaiting approval" },
  { t: "done", text: "answer + citations shipped ✓" },
];
