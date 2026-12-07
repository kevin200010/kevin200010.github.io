import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowDownRight, FiDownload, FiGithub, FiLinkedin } from "react-icons/fi";
import { PROFILE, STATS, TRACE } from "../data";
import { ExtLink, Reveal } from "./ui";
import { CountUp, Marquee } from "./Extras";

const TAG_STYLE = {
  plan: "text-accent2",
  tool: "text-info",
  check: "text-warn",
  gate: "text-accent2",
  done: "text-accent",
};

// A looping, illustrative agent trace: the kind of system Kevin builds, shown rather than told.
function AgentTrace() {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? TRACE.length : 0);

  useEffect(() => {
    if (reduce) return;
    const delay = shown >= TRACE.length ? 3200 : shown === 0 ? 700 : 900;
    const id = setTimeout(() => setShown((n) => (n >= TRACE.length ? 0 : n + 1)), delay);
    return () => clearTimeout(id);
  }, [shown, reduce]);

  return (
    <div className="card overflow-hidden shadow-[0_30px_80px_-30px_rgb(0_0_0/0.5)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <span className="font-mono text-[11px] text-muted">agent.trace · illustrative</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-accent">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> live
        </span>
      </div>
      <ol className="min-h-[17.5rem] space-y-2.5 p-5 font-mono text-[12.5px] leading-relaxed">
        <li className="text-muted">
          <span className="text-ink">$</span> run grounded_answer --query &quot;Are we SOC 2 ready?&quot;
        </li>
        {TRACE.slice(0, shown).map((l, i) => (
          <motion.li
            key={`${l.text}-${i}`}
            initial={reduce ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex gap-3"
          >
            <span className={`w-12 shrink-0 ${TAG_STYLE[l.t]}`}>{l.t}</span>
            <span className="text-ink/85">{l.text}</span>
          </motion.li>
        ))}
        {shown < TRACE.length && <li className="caret text-muted" aria-hidden="true" />}
      </ol>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="glow pointer-events-none absolute -top-40 left-1/2 -z-10 h-[46rem] w-[46rem] -translate-x-1/2" />

      <div className="mx-auto grid max-w-page items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Reveal>
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {PROFILE.name}
              </span>
              <span className="text-accent">{PROFILE.role}</span>
              <span>{PROFILE.location}</span>
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-[3.4rem] leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.4rem]">
              I build AI systems <br className="hidden sm:block" />
              that <em className="text-accent">show their work.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-muted">{PROFILE.lede}</p>
          </Reveal>
          <Reveal delay={0.24} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:brightness-110"
            >
              See selected work <FiArrowDownRight />
            </a>
            <a
              href={PROFILE.resume}
              download="Kevin_Patel_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-3 text-sm transition hover:border-ink"
            >
              <FiDownload /> Resume
            </a>
            <ExtLink
              href={PROFILE.links.github}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-3 text-sm transition hover:border-ink"
            >
              <FiGithub /> GitHub
            </ExtLink>
            <ExtLink
              href={PROFILE.links.linkedin}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-3 text-sm transition hover:border-ink"
            >
              <FiLinkedin /> LinkedIn
            </ExtLink>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <AgentTrace />
        </Reveal>
      </div>

      <div className="mx-auto mt-20 max-w-page px-5 sm:px-8">
        <dl className="grid grid-cols-2 border-y border-line md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={0.05 * i}
              className={`px-1 py-7 sm:px-5 ${i % 2 ? "pl-5" : ""} ${i > 0 ? "md:border-l md:border-line" : ""} ${
                i % 2 ? "border-l border-line" : ""
              } ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-5xl tracking-tight sm:text-6xl">
                <CountUp value={s.value} />
              </dd>
              <dd className="mt-2 text-sm text-ink/90">{s.label}</dd>
              <dd className="mt-1 font-mono text-[11px] text-muted">{s.sub}</dd>
            </Reveal>
          ))}
        </dl>
        <Marquee />
      </div>
    </section>
  );
}
