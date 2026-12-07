import { useReducedMotion } from "framer-motion";

/*
 * One small animated illustration per project. Pure SVG + CSS keyframes (see .d-* in index.css),
 * so they cost nothing to load and stop moving under prefers-reduced-motion.
 */

const T = ({ x, y, children, className = "fill-muted", size = 8, anchor = "start" }) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} className={`font-mono ${className}`}>
    {children}
  </text>
);

const d = (s) => ({ animationDelay: `${s}s` });

function Frame({ label, children }) {
  return (
    <figure className="demo relative overflow-hidden rounded-xl border border-line bg-bg/60" aria-label={label}>
      <svg viewBox="0 0 320 140" className="block h-auto w-full" role="img">
        <title>{label}</title>
        {children}
      </svg>
    </figure>
  );
}

function Dossier() {
  const rows = [
    { w: 170, ok: true },
    { w: 150, ok: true },
    { w: 185, ok: false },
    { w: 130, ok: true },
  ];
  return (
    <Frame label="Resume bullets each checked against a source record; an unsupported one is flagged">
      <rect x="14" y="14" width="172" height="112" rx="6" className="fill-surface stroke-line" />
      <rect x="28" y="26" width="90" height="8" rx="2" className="fill-ink/80" />
      <rect x="28" y="38" width="60" height="5" rx="2" className="fill-muted/50" />
      {rows.map((r, i) => (
        <g key={i} className="d-fade" style={d(0.6 * i)}>
          <rect x="28" y={56 + i * 16} width={r.w - 50} height="5" rx="2" className="fill-muted/60" />
          <g transform={`translate(196 ${50 + i * 16})`}>
            <rect width="112" height="13" rx="6.5" className={r.ok ? "fill-accent/15 stroke-accent/60" : "fill-warn/15 stroke-warn/60"} />
            <T x="56" y="9" anchor="middle" className={r.ok ? "fill-accent" : "fill-warn"} size={7}>
              {r.ok ? `✓ source: role#${i + 1}` : "! flagged: no source"}
            </T>
          </g>
        </g>
      ))}
    </Frame>
  );
}

function Ring({ anim }) {
  const pts = [
    [160, 24],
    [214, 70],
    [160, 116],
    [106, 70],
  ];
  return (
    <Frame label="Four devices in a ring passing key/value blocks while queries stay put">
      <circle cx="160" cy="70" r="46" fill="none" className="d-dash stroke-line" strokeWidth="1.5" />
      {anim &&
        [0, 1, 2, 3].map((i) => (
          <rect key={i} x="-5" y="-4" width="10" height="8" rx="2" className="fill-accent">
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              begin={`${-i}s`}
              path="M160,24 A46,46 0 0 1 206,70 A46,46 0 0 1 160,116 A46,46 0 0 1 114,70 A46,46 0 0 1 160,24"
            />
          </rect>
        ))}
      {pts.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 20} y={y - 11} width="40" height="22" rx="5" className="fill-surface stroke-line" />
          <T x={x} y={y + 3} anchor="middle" className="fill-ink" size={8}>
            dev{i}
          </T>
        </g>
      ))}
      <T x="252" y="58" size={7}>K/V rotate →</T>
      <T x="252" y="70" size={7}>queries stay</T>
      <T x="252" y="88" className="fill-accent" size={9}>
        7.3× TTFT
      </T>
      <T x="16" y="66" size={7}>32k-token</T>
      <T x="16" y="77" size={7}>RAG prompt</T>
    </Frame>
  );
}

function MedAgent() {
  const tiers = [
    ["Literature", 150],
    ["Clinical ref.", 90],
    ["Guidelines", 125],
    ["Regulatory", 70],
  ];
  return (
    <Frame label="A question searched across four tiers of medical sources, answered with citations">
      <rect x="16" y="12" width="288" height="18" rx="9" className="fill-surface stroke-line" />
      <T x="28" y="24" className="fill-ink" size={8}>
        Q: aspirin for primary prevention at 65?
      </T>
      {tiers.map(([n, w], i) => (
        <g key={n}>
          <T x="16" y={52 + i * 20} size={7.5}>
            {n}
          </T>
          <rect x="84" y={45 + i * 20} width="170" height="8" rx="4" className="fill-line/60" />
          <rect x="84" y={45 + i * 20} width={w} height="8" rx="4" className="d-grow fill-accent/80" style={d(0.35 * i)} />
          <g className="d-fade" style={d(0.35 * i + 0.8)}>
            <rect x="262" y={43 + i * 20} width="22" height="12" rx="3" className="fill-accent2/15 stroke-accent2/60" />
            <T x="273" y={52 + i * 20} anchor="middle" className="fill-accent2" size={7}>
              [{i + 1}]
            </T>
          </g>
        </g>
      ))}
    </Frame>
  );
}

function AgentGraph({ label, root, kids, out }) {
  const xs = [70, 160, 250];
  return (
    <Frame label={label}>
      <rect x="115" y="10" width="90" height="22" rx="11" className="d-pulse fill-accent2/15 stroke-accent2/70" />
      <T x="160" y="24" anchor="middle" className="fill-accent2" size={8}>
        {root}
      </T>
      {kids.map((k, i) => (
        <g key={k}>
          <path d={`M160 32 C160 48 ${xs[i]} 44 ${xs[i]} 60`} fill="none" strokeWidth="1.2" className="d-dash stroke-accent/70" />
          <rect x={xs[i] - 40} y="60" width="80" height="20" rx="5" className="fill-surface stroke-line" />
          <T x={xs[i]} y="73" anchor="middle" className="fill-ink" size={7.5}>
            {k}
          </T>
          <path d={`M${xs[i]} 80 C${xs[i]} 96 160 92 160 106`} fill="none" strokeWidth="1.2" className="d-dash stroke-line" />
        </g>
      ))}
      <g className="d-fade" style={d(1.2)}>
        <rect x="95" y="106" width="130" height="22" rx="11" className="fill-accent/15 stroke-accent/70" />
        <T x="160" y="120" anchor="middle" className="fill-accent" size={8}>
          {out}
        </T>
      </g>
    </Frame>
  );
}

function Pii() {
  return (
    <Frame label="Typed text with an email address and card number flagged as personal data">
      <rect x="16" y="20" width="288" height="44" rx="8" className="fill-surface stroke-line" />
      <T x="28" y="38" className="fill-ink" size={8.5}>
        Hi, reach me at jane.doe@acme.com
      </T>
      <T x="28" y="54" className="fill-ink" size={8.5}>
        card ending 4111 1111 1111 1111
      </T>
      <rect x="107" y="30" width="89" height="11" rx="2" className="d-fade fill-warn/25 stroke-warn" style={d(0.4)} />
      <rect x="88" y="46" width="98" height="11" rx="2" className="d-fade fill-red-500/20 stroke-red-500" style={d(1.1)} />
      <g className="d-fade" style={d(0.6)}>
        <rect x="16" y="78" width="70" height="16" rx="8" className="fill-warn/15 stroke-warn/70" />
        <T x="51" y="89" anchor="middle" className="fill-warn" size={7.5}>
          EMAIL · med
        </T>
      </g>
      <g className="d-fade" style={d(1.3)}>
        <rect x="92" y="78" width="104" height="16" rx="8" className="fill-red-500/15 stroke-red-500/70" />
        <T x="144" y="89" anchor="middle" className="fill-red-500" size={7.5}>
          CREDIT_CARD · high
        </T>
      </g>
      <T x="16" y="116" size={7.5}>
        regex fast-path + DeBERTa NER · runs offline
      </T>
      <circle cx="292" cy="112" r="9" className="d-pulse fill-accent/20 stroke-accent" />
    </Frame>
  );
}

function Rfp() {
  const rows = ["R1 security", "R2 uptime SLA", "R3 SOC 2", "R4 data residency", "R5 pricing"];
  const marks = [
    ["✓", "✓", "✓"],
    ["✓", "✓", "✓"],
    ["✓", "✓", "✓"],
    ["✕", "–", "–"],
    ["✓", "✓", "…"],
  ];
  const cols = ["evidence", "draft", "claims"];
  return (
    <Frame label="Requirements matrix: evidence, draft and claim check per requirement, with one gap flagged">
      {cols.map((c, j) => (
        <T key={c} x={170 + j * 50} y="18" anchor="middle" size={7}>
          {c}
        </T>
      ))}
      {rows.map((r, i) => (
        <g key={r}>
          <line x1="16" x2="304" y1={26 + i * 22} y2={26 + i * 22} className="stroke-line" />
          <T x="16" y={41 + i * 22} className="fill-ink" size={8}>
            {r}
          </T>
          {marks[i].map((m, j) => (
            <g key={j} className="d-fade" style={d(0.25 * i + 0.3 * j)}>
              <T
                x={170 + j * 50}
                y={41 + i * 22}
                anchor="middle"
                size={10}
                className={m === "✕" ? "fill-warn" : m === "✓" ? "fill-accent" : "fill-muted"}
              >
                {m}
              </T>
            </g>
          ))}
        </g>
      ))}
    </Frame>
  );
}

function Civic({ anim }) {
  const clusters = [
    [250, 34, "water supply", 14],
    [250, 72, "road damage", 9],
    [250, 110, "power cuts", 6],
  ];
  return (
    <Frame label="Incoming grievances in many languages flowing into deduplicated clusters">
      {["नमस्ते", "வணக்கம்", "hello", "hola"].map((w, i) => (
        <T key={w} x="16" y={36 + i * 24} size={8}>
          {w}
        </T>
      ))}
      <rect x="92" y="54" width="62" height="32" rx="6" className="fill-surface stroke-line" />
      <T x="123" y="68" anchor="middle" className="fill-ink" size={7.5}>
        Kafka
      </T>
      <T x="123" y="79" anchor="middle" size={6.5}>
        embed + int8
      </T>
      {clusters.map(([x, y, n, c]) => (
        <g key={n}>
          <circle cx={x} cy={y} r="13" className="fill-accent/10 stroke-accent/60" />
          <T x={x} y={y + 3} anchor="middle" className="fill-accent" size={8}>
            {c}
          </T>
          <T x={x + 18} y={y + 3} size={7}>
            {n}
          </T>
        </g>
      ))}
      {anim &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} r="3" className={i % 2 ? "fill-accent2" : "fill-accent"}>
            <animateMotion
              dur="2.4s"
              begin={`${-i * 0.4}s`}
              repeatCount="indefinite"
              path={`M60 ${36 + (i % 4) * 24} L92 70 L154 70 L237 ${[34, 72, 110][i % 3]}`}
            />
          </circle>
        ))}
    </Frame>
  );
}

function Voice() {
  const bars = (n, y, cls, off) =>
    Array.from({ length: n }, (_, i) => (
      <rect
        key={i}
        x={70 + i * 7}
        y={y - 14}
        width="4"
        height="28"
        rx="2"
        className={`d-bar ${cls}`}
        style={{ animationDelay: `${((i * 37 + off) % 11) / 10}s` }}
      />
    ));
  return (
    <Frame label="Live speech-to-speech conversation: user audio in, assistant audio out with a tool call">
      <T x="16" y="44" size={8}>
        you
      </T>
      {bars(32, 40, "fill-muted/60", 0)}
      <T x="16" y="104" className="fill-accent" size={8}>
        Nova
      </T>
      {bars(32, 100, "fill-accent", 5)}
      <g className="d-fade" style={d(0.8)}>
        <rect x="104" y="60" width="132" height="16" rx="8" className="fill-accent2/15 stroke-accent2/60" />
        <T x="170" y="71" anchor="middle" className="fill-accent2" size={7.5}>
          tool: benefits_policy_kb()
        </T>
      </g>
    </Frame>
  );
}

function Pareto() {
  const cloud = [
    [70, 40], [90, 55], [110, 35], [130, 60], [150, 45], [170, 70], [100, 80], [140, 85], [190, 55], [210, 75], [120, 100], [160, 95], [230, 90], [80, 95],
  ];
  const front = [
    [60, 108], [85, 92], [115, 80], [150, 70], [190, 64], [235, 60], [280, 58],
  ];
  return (
    <Frame label="Design candidates with the predicted Pareto front highlighted">
      <line x1="40" y1="120" x2="300" y2="120" className="stroke-line" />
      <line x1="40" y1="16" x2="40" y2="120" className="stroke-line" />
      <T x="296" y="132" anchor="end" size={7}>
        objective 1 →
      </T>
      <T x="44" y="14" size={7}>
        ↑ objective 2
      </T>
      {cloud.map(([x, y], i) => (
        <circle key={i} cx={x + 10} cy={y - 20} r="3" className="fill-muted/40" />
      ))}
      <path
        d={`M${front.map((p) => p.join(" ")).join(" L")}`}
        fill="none"
        strokeWidth="1.5"
        className="d-draw stroke-accent"
        pathLength="1"
      />
      {front.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" className="d-fade fill-accent" style={d(0.2 * i)} />
      ))}
    </Frame>
  );
}

function Clusters() {
  const groups = [
    { c: [80, 52], cls: "fill-accent", n: "high-potential" },
    { c: [165, 40], cls: "fill-accent2", n: "nurture" },
    { c: [250, 66], cls: "fill-muted", n: "low fit" },
  ];
  const offs = [[0, 0], [12, 6], [-10, 8], [6, -12], [-14, -6], [16, -4], [-4, 16], [10, 14], [-16, 12]];
  return (
    <Frame label="Companies clustered by embedding into high-potential, nurture and low-fit segments">
      {groups.map((g, gi) => (
        <g key={g.n}>
          <circle cx={g.c[0]} cy={g.c[1]} r="30" fill="none" strokeDasharray="3 3" className="d-fade stroke-line" style={d(0.8 + gi * 0.2)} />
          {offs.map(([dx, dy], i) => (
            <circle key={i} cx={g.c[0] + dx} cy={g.c[1] + dy} r="3" className={`d-fade ${g.cls}`} style={d(0.05 * i + gi * 0.15)} />
          ))}
          <T x={g.c[0]} y={g.c[1] + 44} anchor="middle" size={7}>
            {g.n}
          </T>
        </g>
      ))}
      <T x="16" y="132" size={7}>
        675+ company profiles · embeddings → KNN / DBSCAN
      </T>
    </Frame>
  );
}

function Retail() {
  const items = [
    ["Tomatoes", "24 kg"],
    ["Basil", "40 bn"],
    ["Onions", "18 kg"],
  ];
  return (
    <Frame label="A supplier invoice parsed into inventory records">
      <rect x="16" y="14" width="96" height="112" rx="5" className="fill-surface stroke-line" />
      <T x="26" y="30" className="fill-ink" size={8}>
        INVOICE #2291
      </T>
      {items.map((_, i) => (
        <g key={i}>
          <rect x="26" y={44 + i * 18} width="50" height="5" rx="2" className="fill-muted/60" />
          <rect x="82" y={44 + i * 18} width="20" height="5" rx="2" className="fill-muted/40" />
        </g>
      ))}
      <rect x="26" y="104" width="76" height="5" rx="2" className="fill-muted/30" />
      <rect x="22" y="40" width="86" height="12" rx="2" className="d-scan fill-accent/15 stroke-accent/50" />
      <T x="150" y="60" anchor="middle" className="fill-accent2" size={7}>
        extract
      </T>
      <T x="150" y="72" anchor="middle" className="fill-accent2" size={7}>
        + validate
      </T>
      <path d="M124 80 L176 80" className="d-dash stroke-accent2/70" strokeWidth="1.2" />
      <rect x="186" y="22" width="120" height="96" rx="5" className="fill-surface stroke-line" />
      <T x="196" y="38" size={7}>
        SKU
      </T>
      <T x="296" y="38" anchor="end" size={7}>
        qty
      </T>
      {items.map(([n, q], i) => (
        <g key={n} className="d-fade" style={d(0.5 + 0.45 * i)}>
          <line x1="192" x2="300" y1={46 + i * 22} y2={46 + i * 22} className="stroke-line" />
          <T x="196" y={60 + i * 22} className="fill-ink" size={8}>
            {n}
          </T>
          <T x="296" y={60 + i * 22} anchor="end" className="fill-accent" size={8}>
            {q}
          </T>
        </g>
      ))}
    </Frame>
  );
}

function Clinician() {
  const steps = [
    ["patient", "context", "fill-surface stroke-line", "fill-ink"],
    ["curated", "evidence", "fill-surface stroke-line", "fill-ink"],
    ["traceable", "draft", "fill-accent2/15 stroke-accent2/60", "fill-accent2"],
    ["clinician", "approves", "fill-accent/15 stroke-accent", "fill-accent"],
  ];
  return (
    <Frame label="Guidance flows from patient context and curated evidence to a draft that a clinician must approve">
      {steps.map(([a, b, box, txt], i) => (
        <g key={a}>
          <rect x={14 + i * 76} y="44" width="64" height="40" rx="8" className={`${box} ${i === 3 ? "d-pulse" : ""}`} />
          <T x={46 + i * 76} y="61" anchor="middle" className={txt} size={8}>
            {a}
          </T>
          <T x={46 + i * 76} y="73" anchor="middle" className={txt} size={8}>
            {b}
          </T>
          {i < 3 && <path d={`M${78 + i * 76} 64 L${90 + i * 76} 64`} className="d-dash stroke-muted" strokeWidth="1.2" />}
        </g>
      ))}
      <T x="160" y="112" anchor="middle" size={7.5}>
        nothing reaches a patient before sign-off
      </T>
      <T x="160" y="28" anchor="middle" size={7.5}>
        clinician-review-first design
      </T>
    </Frame>
  );
}

function Cloud() {
  const W = 24,
    H = 9;
  const cell = (x, y) => {
    const v = Math.sin(x * 0.55) + Math.cos(y * 0.9 + x * 0.2) + Math.sin((x + y) * 0.3);
    return v > 1 ? 2 : v > -0.2 ? 1 : 0;
  };
  const cls = ["fill-muted/25", "fill-accent2/60", "fill-accent/80"];
  return (
    <Frame label="Satellite pixels segmented into cloud classes">
      {Array.from({ length: W * H }, (_, k) => {
        const x = k % W,
          y = Math.floor(k / W);
        return (
          <rect
            key={k}
            x={16 + x * 12}
            y={14 + y * 12}
            width="11"
            height="11"
            rx="1.5"
            className={`d-fade ${cls[cell(x, y)]}`}
            style={d(x * 0.06)}
          />
        );
      })}
      <T x="16" y="132" size={7}>
        clear · thin · dense cloud  (DBSCAN / K-Medoids)
      </T>
    </Frame>
  );
}

function Qlora() {
  const grid = (x0, y0, w, h, cls, s = 8) =>
    Array.from({ length: w * h }, (_, k) => (
      <rect key={k} x={x0 + (k % w) * s} y={y0 + Math.floor(k / w) * s} width={s - 1.5} height={s - 1.5} rx="1" className={cls} />
    ));
  return (
    <Frame label="A frozen 4-bit weight matrix plus two small trainable low-rank adapter matrices">
      <g>{grid(20, 20, 11, 11, "fill-muted/30")}</g>
      <T x="64" y="122" anchor="middle" size={7.5}>
        W · 4-bit, frozen
      </T>
      <T x="124" y="68" anchor="middle" className="fill-ink" size={14}>
        +
      </T>
      <g className="d-pulse">{grid(146, 20, 2, 11, "fill-accent/80")}</g>
      <T x="154" y="122" anchor="middle" className="fill-accent" size={7.5}>
        B
      </T>
      <T x="176" y="68" anchor="middle" className="fill-ink" size={10}>
        ×
      </T>
      <g className="d-pulse" style={d(0.5)}>{grid(190, 56, 11, 2, "fill-accent2/80")}</g>
      <T x="234" y="86" anchor="middle" className="fill-accent2" size={7.5}>
        A · rank r
      </T>
      <T x="300" y="40" anchor="end" size={7.5}>
        LLaMA-2-7B
      </T>
      <T x="300" y="110" anchor="end" className="fill-accent" size={8}>
        ~4× less memory
      </T>
    </Frame>
  );
}

export default function Demo({ id }) {
  const anim = !useReducedMotion();
  switch (id) {
    case "dossier":
      return <Dossier />;
    case "ring":
      return <Ring anim={anim} />;
    case "medagent":
      return <MedAgent />;
    case "complitru":
      return (
        <AgentGraph
          label="Supervisor agent routing a compliance question to policy retrieval, cost analysis and a security scan"
          root="supervisor"
          kids={["policy RAG", "cost analysis", "security scan"]}
          out="answer + citations"
        />
      );
    case "rfp":
      return <Rfp />;
    case "pii":
      return <Pii />;
    case "civic":
      return <Civic anim={anim} />;
    case "voice":
      return <Voice />;
    case "siemens":
      return <Pareto />;
    case "westlake":
      return <Clusters />;
    case "retail":
      return <Retail />;
    case "curie":
      return <Clinician />;
    case "imd":
      return <Cloud />;
    case "qlora":
      return <Qlora />;
    default:
      return null;
  }
}
