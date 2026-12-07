import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiLock } from "react-icons/fi";
import { CATEGORIES, NOW, PROJECTS } from "../data";
import { ExtLink, Reveal, Section } from "./ui";
import { Pipeline } from "./Extras";
import Demo from "./Demos";

export function Now() {
  return (
    <Section
      id="now"
      index="01"
      title={
        <>
          Right now, I&apos;m building <em className="text-accent">at two companies.</em>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2">
        {NOW.map((n, i) => (
          <Reveal key={n.org} delay={i * 0.08} className="spotlight card group relative overflow-hidden p-7">
            <div className="absolute right-0 top-0 h-32 w-32 translate-x-10 -translate-y-10 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/20" />
            <div className="flex items-center justify-between">
              <span className="eyebrow">{n.kind}</span>
              <span className="font-mono text-[11px] text-accent">since {n.since}</span>
            </div>
            <h3 className="mt-5 font-serif text-4xl">{n.org}</h3>
            <p className="mt-1 text-sm text-muted">{n.role}</p>
            <p className="mt-5 leading-relaxed text-ink/85">{n.blurb}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {n.tags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ p }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className={`spotlight card group flex flex-col p-6 transition-colors hover:border-accent/60 sm:p-7 ${
        p.feature ? "md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1fr_1.25fr] lg:gap-10" : ""
      }`}
    >
      <div className="flex flex-col">
        {!p.feature && (
          <div className="mb-5">
            <Demo id={p.id} />
          </div>
        )}
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow">{p.kicker}</span>
          {p.feature && <span className="chip border-accent/50 text-accent">featured</span>}
        </div>
        <h3 className={`mt-4 font-serif leading-tight ${p.feature ? "text-4xl sm:text-5xl" : "text-3xl"}`}>
          {p.title}
        </h3>
        <div className="mt-5 flex items-baseline gap-3">
          <span className={`font-serif text-accent ${p.feature ? "text-6xl" : "text-5xl"}`}>{p.metric.value}</span>
          <span className="max-w-[12rem] text-sm leading-snug text-muted">{p.metric.label}</span>
        </div>
        {p.feature && (
          <div className="mt-6">
            <Demo id={p.id} />
          </div>
        )}
        {p.feature && <div className="mt-auto hidden lg:block"><Links p={p} /></div>}
      </div>

      <div className={`mt-5 flex flex-1 flex-col ${p.feature ? "lg:mt-0" : ""}`}>
        <p className="leading-relaxed text-ink/90">{p.summary}</p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3">
              <span className="mt-[0.6em] h-px w-3 shrink-0 bg-accent" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        {p.pipeline && <Pipeline steps={p.pipeline} />}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
        <div className={`mt-auto pt-6 ${p.feature ? "lg:hidden" : ""}`}>
          <Links p={p} />
        </div>
      </div>
    </motion.article>
  );
}

function Links({ p }) {
  return (
    <div className="flex flex-wrap items-center gap-4 pt-6 text-sm">
      {p.links.map((l) => (
        <ExtLink key={l.href} href={l.href} className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent">
          {l.label} <FiArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </ExtLink>
      ))}
      {p.note && (
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
          <FiLock size={11} /> {p.note}
        </span>
      )}
    </div>
  );
}

export function Work() {
  const [cat, setCat] = useState("all");
  const list = PROJECTS.filter((p) => cat === "all" || p.cats.includes(cat));

  return (
    <Section
      id="work"
      index="02"
      title={
        <>
          Selected work: <em className="text-accent">products, platforms, experiments.</em>
        </>
      }
      intro="Personal builds and production systems. The common thread is grounding: models that cite, check and hand off to a human when they should."
    >
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={cat === c.id}
            onClick={() => setCat(c.id)}
            className={`rounded-full border px-4 py-2 font-mono text-xs transition ${
              cat === c.id ? "border-ink bg-ink text-bg" : "border-line text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
