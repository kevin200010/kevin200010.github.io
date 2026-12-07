// ATS-friendly US resume: single column, standard headings, real text (no tables, text boxes,
// images, headers/footers), standard bullets, contact details in the body.
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, TabStopType, BorderStyle,
  ExternalHyperlink,
} = require("docx");

const FONT = "Calibri";
const BODY = 21; // 10.5 pt
const RIGHT = 10080; // text width at 0.75" margins on US Letter

const run = (text, o = {}) => new TextRun({ text, font: FONT, size: BODY, ...o });

const heading = (text) =>
  new Paragraph({
    spacing: { before: 200, after: 80 },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "1F3A5F", space: 2 } },
    children: [run(text.toUpperCase(), { bold: true, size: 23, color: "1F3A5F", characterSpacing: 10 })],
  });

const bullet = (text) =>
  new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 30, line: 252 },
    children: [run(text)],
  });

// "Company | Title | Location" on the left, dates flush right via a right tab stop.
const role = (org, title, place, dates) => [
  new Paragraph({
    spacing: { before: 110, after: 20 },
    keepNext: true,
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
    children: [
      run(org, { bold: true }),
      run(place ? `, ${place}` : ""),
      run(`\t${dates}`, { bold: true }),
    ],
  }),
  new Paragraph({ spacing: { after: 40 }, keepNext: true, children: [run(title, { italics: true })] }),
];

const project = (name, stack, link, text) =>
  new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 40, line: 252 },
    children: [
      run(name, { bold: true }),
      run(` (${stack})`, { italics: true }),
      run(`: ${text}`),
      ...(link ? [run(` ${link}`, { color: "1F3A5F" })] : []),
    ],
  });

const skill = (label, items) =>
  new Paragraph({
    spacing: { after: 30, line: 252 },
    children: [run(`${label}: `, { bold: true }), run(items)],
  });

const link = (text, url) =>
  new ExternalHyperlink({ link: url, children: [run(text, { color: "1F3A5F" })] });

const sep = () => run("  |  ", { color: "666666" });

const children = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 20 },
    children: [run("KEVIN PATEL", { bold: true, size: 40, color: "1F3A5F" })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [run("AI / ML Engineer  |  Agentic AI  |  Generative AI  |  Machine Learning", { bold: true })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 20 },
    children: [
      run("Chicago, IL"), sep(), run("517-505-9591"), sep(),
      link("kevin18patel@gmail.com", "mailto:kevin18patel@gmail.com"),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 60 },
    children: [
      link("linkedin.com/in/connect-kevin-patel", "https://www.linkedin.com/in/connect-kevin-patel/"), sep(),
      link("github.com/kevin200010", "https://github.com/kevin200010"), sep(),
      link("kevin200010.github.io", "https://kevin200010.github.io/"),
    ],
  }),

  heading("Professional Summary"),
  new Paragraph({
    spacing: { after: 40, line: 252 },
    children: [
      run(
        "AI/ML Engineer with 5+ years of experience building production agentic AI, retrieval-augmented generation (RAG), " +
          "document intelligence, computer vision and forecasting systems across healthcare, compliance, retail and enterprise " +
          "on AWS, GCP and Azure. Builds Python/FastAPI services, multi-agent LLM pipelines with LangGraph, and the retrieval, " +
          "grounding, evaluation and human-review layers that make them reliable. Known for measurable results and for reporting " +
          "honestly when the data does not support a model.",
      ),
    ],
  }),

  heading("Technical Skills"),
  skill("Generative AI & Agents", "LLMs, LangGraph, LangChain, multi-agent orchestration, tool calling, RAG, hybrid retrieval and reranking, grounded generation, structured extraction, LLM evaluation, prompt engineering, MCP, Amazon Bedrock, Nova Sonic, Azure OpenAI, OpenAI, Gemini, Claude"),
  skill("Machine Learning", "PyTorch, TensorFlow, Hugging Face, LoRA/QLoRA, PEFT, RLHF, scikit-learn, LightGBM, XGBoost, NLP, NER, computer vision, time-series forecasting, clustering, anomaly and risk scoring"),
  skill("Languages & Backend", "Python, SQL, Go, Java, Scala, JavaScript/TypeScript, R; FastAPI, REST, server-sent events, Docker, CI/CD, Git, Linux, NGINX, Terraform"),
  skill("Data & Cloud", "PostgreSQL, pgvector, Qdrant, ChromaDB, FAISS, Cosmos DB, Kafka, PySpark; AWS (SageMaker, Lambda, Kinesis, Glue, Redshift, EC2), GCP (Cloud Run, Pub/Sub), Azure (Functions, Blob Storage)"),

  heading("Professional Experience"),
  ...role("Curie (Telehealth)", "Founding AI Engineer", "", "Jul 2026 – Present"),
  bullet("Build patient-onboarding search and evidence-retrieval tools and Python/Go backend services for agentic healthcare assistance, including server-sent progress events so clinicians can follow agent steps in real time."),
  bullet("Designed a clinician-review-first workflow for preventive-care guidance that retrieves patient history, searches curated recommendations and drafts source-traceable guidance released only after provider approval."),
  bullet("Evaluated clinical evidence sources (USPSTF, AHRQ CDS Connect, specialty-society guidelines) for provenance, licensing and US applicability, and defined agent tool boundaries with explicit approval gates."),

  ...role("RICEFW Technologies", "Senior AI Engineer", "Okemos, MI", "Mar 2026 – Present"),
  bullet("Architect tenant-specific APIs and containerized inference for a retail POS platform: GenAI-assisted invoice-to-inventory extraction and validation, low-latency produce image recognition mapped to tenant catalogs, and per-SKU replenishment forecasting."),
  bullet("Ran a LightGBM and two-stage demand-forecasting study under rolling temporal validation; showed the sparse demand signal could not yet beat baseline and documented failure modes instead of reporting artificial lift."),
  bullet("Delivered multi-agent RFP/RFE response and ticket-intelligence services using pgvector ANN search, metadata-aware hybrid reranking, evidence mapping, claim validation and human review, deployed on GCP Cloud Run."),

  ...role("Global Mobility Services", "AI Engineer", "Chicago, IL", "Jan 2024 – Mar 2026"),
  bullet("Led architecture of CompliTru AI, a LangGraph multi-agent compliance investigation platform, reducing manual work by 60% and increasing task success by 35%."),
  bullet("Implemented enterprise RAG with retrieval optimization and grounding, delivering 40% faster responses, 30% higher factual accuracy and 25% fewer hallucinations in targeted workflows."),
  bullet("Built a real-time speech-to-speech voice assistant on Amazon Nova Sonic and Bedrock with knowledge-base and benefits-policy tools, deployed on EC2 behind NGINX."),
  bullet("Developed AI workflows for Terraform generation and ML fraud/risk scoring with SageMaker MLOps, reducing debugging and onboarding time by 35% and financial loss by 20%."),
  bullet("Built batch and streaming pipelines (Kinesis, Lambda, Glue, Redshift, PySpark) and SARIMAX, Prophet, LSTM and GRU forecasts, improving forecast accuracy by up to 20%."),

  ...role("Siemens", "Machine Learning Engineer (Capstone)", "East Lansing, MI", "Dec 2023 – Apr 2024"),
  bullet("Developed inverse deep neural network and mixture density network models for multi-objective engineering optimization and Pareto-front prediction, shortening design iterations by 15% and avoiding $220K in projected losses."),

  ...role("Westlake Chemical", "Data Scientist (Capstone)", "East Lansing, MI", "Aug 2023 – Jan 2024"),
  bullet("Built GenAI-enhanced B2B customer segmentation across 675+ companies using web and PDF ingestion, LangChain RAG, embeddings, KNN and DBSCAN clustering."),

  ...role("VERN.ai", "AI Engineer", "East Lansing, MI", "Aug 2022 – Dec 2023"),
  bullet("Built LLM client segmentation with RAG and knowledge-graph retrieval; fine-tuned LLaMA-2-7B with QLoRA (4-bit, PEFT), cutting GPU memory about 4x, and evaluated LoRA/RLHF adaptation on precision, recall, latency and cost."),
  bullet("Created multimodal text, audio and vision workflows and streaming analytics, increasing ingestion throughput by 35%."),

  ...role("India Meteorological Department", "Data Scientist", "India", "May 2021 – Jun 2022"),
  bullet("Segmented satellite and radar cloud imagery with DBSCAN, K-Means and K-Medoids, improving segmentation accuracy by 51%, and improved short-term weather forecasts by 20% with ARIMA, LSTM and GRU models."),

  heading("Selected Projects"),
  project("Dossier, AI Career Profile & Resume Platform", "React Native, FastAPI, PostgreSQL, Claude", null,
    "Grounded resume generator in development: the LLM writes wording only, every bullet cites its source profile record, and a grounding check flags unsupported claims."),
  project("Ring Attention for Long-Context RAG", "MLX, Qwen3-4B, Python", "github.com/kevin200010/ring-attention-ttft",
    "Cut time-to-first-token for a 32K-token RAG prompt 7.3x on 8 devices (27.9 s to 3.8 s) with zigzag sharding, with outputs matching standard prefill."),
  project("Medical Evidence Agent", "LangGraph, LangChain, PubMed APIs", "github.com/kevin200010/search-med-agent",
    "Cited answers from four tiers of medical sources plus 12 validated clinical calculators computed in code, not by the LLM."),
  project("PII Guard", "Rust, Tauri, React, ONNX Runtime, DeBERTa", "github.com/kevin200010/PII-Gaurd",
    "Offline desktop tool flagging personal data in typed and copied text with regex and a local INT8 DeBERTa NER model."),
  project("Civic Pulse DPI", "FastAPI, Kafka, Qdrant, PostgreSQL, Docker", "github.com/kevin200010/civic-pulse-dpi",
    "Event-driven backend that clusters and deduplicates multilingual grievances; int8 quantization cuts vector memory 75%."),

  heading("Education"),
  new Paragraph({ spacing: { after: 30 }, children: [run("Michigan State University", { bold: true }), run(", East Lansing, MI  |  Master's in Data Science")] }),
  new Paragraph({ spacing: { after: 30 }, children: [run("Pandit Deendayal Energy University", { bold: true }), run(", Gandhinagar, India  |  Bachelor's in Computer Science")] }),

  heading("Awards"),
  bullet("Best Presentation & Visualization Award, AGRI Datathon (48-hour challenge), HDSI Data Initiative, 2024"),
];

const doc = new Document({
  creator: "Kevin Patel",
  title: "Kevin Patel - AI/ML Engineer Resume",
  styles: { default: { document: { run: { font: FONT, size: BODY } } } },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 300, hanging: 220 } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1008, bottom: 1008, left: 1080, right: 1080 },
        },
      },
      children,
    },
  ],
});

Packer.toBuffer(doc).then((b) => fs.writeFileSync("Kevin_Patel_Resume.docx", b));
