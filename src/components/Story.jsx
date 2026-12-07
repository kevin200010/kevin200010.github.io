import { useState } from "react";
import { FiArrowUpRight, FiAward, FiDownload, FiGithub, FiLinkedin, FiMail, FiTwitter } from "react-icons/fi";
import { SiMedium } from "react-icons/si";
import { COMMUNITY, EDUCATION, EXPERIENCE, PROFILE, SKILLS, WRITING } from "../data";
import { ExtLink, Reveal, Section } from "./ui";
import portrait from "../assets/kevin.webp";
import candid from "../assets/about.webp";

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      title={
        <>
          Five-plus years, <em className="text-accent">seven teams.</em>
        </>
      }
      intro="From satellite imagery and forecasting to agentic platforms in healthcare and retail."
    >
      <ol className="relative">
        {EXPERIENCE.map((e, i) => (
          <Reveal
            as="li"
            key={e.org + e.period}
            delay={Math.min(i, 3) * 0.04}
            className="group grid gap-3 border-t border-line py-8 md:grid-cols-[12rem_1fr] md:gap-10"
          >
            <div className="font-mono text-xs text-muted md:pt-2">{e.period}</div>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-serif text-3xl transition group-hover:text-accent">{e.org}</h3>
                <span className="text-sm text-ink/80">{e.role}</span>
                <span className="font-mono text-[11px] text-muted">{e.place}</span>
              </div>
              <ul className="mt-4 max-w-3xl space-y-2 text-[0.95rem] leading-relaxed text-muted">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-[0.65em] h-px w-3 shrink-0 bg-line group-hover:bg-accent" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Writing() {
  return (
    <Section
      id="writing"
      index="05"
      title={
        <>
          Writing &amp; <em className="text-accent">community.</em>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow mb-4">On Medium</p>
          <ul>
            {WRITING.map((w, i) => (
              <Reveal as="li" key={w.href} delay={i * 0.04}>
                <ExtLink
                  href={w.href}
                  className="group grid grid-cols-[1fr_auto] items-start gap-4 border-t border-line py-5"
                >
                  <div>
                    <h3 className="font-serif text-2xl leading-snug transition group-hover:text-accent">{w.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-3 font-mono text-[11px] text-muted">
                      <span>{w.date}</span>
                      {w.tags.map((t) => (
                        <span key={t}>#{t}</span>
                      ))}
                    </div>
                  </div>
                  <FiArrowUpRight className="mt-2 text-lg text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </ExtLink>
              </Reveal>
            ))}
          </ul>
          <ExtLink href={PROFILE.links.medium} className="link-underline mt-5 inline-flex items-center gap-1 text-sm">
            All posts on Medium <FiArrowUpRight />
          </ExtLink>
        </div>

        <div>
          <p className="eyebrow mb-4">Events &amp; recognition</p>
          <ul className="card divide-y divide-line">
            {COMMUNITY.map((c) => (
              <li key={c.title} className="flex gap-4 px-5 py-4">
                <span className="pt-0.5 font-mono text-[11px] text-muted">{c.year}</span>
                <div>
                  <div className="flex items-center gap-2 text-sm text-ink">
                    {c.award && <FiAward className="text-accent" />} {c.title}
                  </div>
                  <div className={`mt-0.5 text-xs ${c.award ? "text-accent" : "text-muted"}`}>{c.note}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function About() {
  return (
    <Section
      id="about"
      index="06"
      title={
        <>
          The person <em className="text-accent">behind the pipelines.</em>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[22rem_1fr] lg:gap-14">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-2xl border border-line">
            <img src={portrait} alt="Kevin Patel" className="aspect-[4/5] w-full object-cover"/>
          </div>
          <img
            src={candid}
            alt="Kevin in Chicago"
            loading="lazy"
            className="absolute -bottom-6 -right-4 hidden w-32 rotate-3 rounded-xl border-4 border-bg object-cover shadow-xl sm:block"
          />
        </Reveal>

        <div>
          <Reveal>
            <div className="space-y-5 text-[1.05rem] leading-relaxed text-ink/85">
              <p>
                I started in classic data science: satellite cloud segmentation, weather forecasting,
                clustering and NLP. Then LLMs arrived and I moved to where the hard problems
                are now: getting language models to retrieve the right evidence, use tools safely, and stop
                when they don&apos;t know.
              </p>
              <p>
                Today I build agentic systems where a wrong answer is expensive: clinical guidance that
                waits for a physician, compliance answers that cite their sources, forecasts that report
                when the signal isn&apos;t there. On the side I run experiments on inference speed and build
                tools I want to exist.
              </p>
              <p className="text-muted">
                Based in Chicago. Michigan State alum. {PROFILE.available}.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {SKILLS.map((s, i) => (
              <Reveal key={s.group} delay={i * 0.05}>
                <p className="eyebrow mb-3">{s.group}</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <span key={it} className="chip text-ink/80">
                      {it}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <p className="eyebrow mb-3">Education</p>
            <ul className="divide-y divide-line border-y border-line">
              {EDUCATION.map((e) => (
                <li key={e.school} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                  <span className="font-serif text-xl">{e.school}</span>
                  <span className="text-sm text-muted">{e.degree}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: "", message: "" });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // GitHub Pages is static, so the form opens the visitor's email client with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${form.name || "your portfolio"}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const socials = [
    [FiDownload, "Resume (PDF)", PROFILE.resume, "Kevin_Patel_Resume.pdf"],
    [FiMail, "Email", `mailto:${PROFILE.email}`, PROFILE.email],
    [FiLinkedin, "LinkedIn", PROFILE.links.linkedin, "connect-kevin-patel"],
    [FiGithub, "GitHub", PROFILE.links.github, "kevin200010"],
    [SiMedium, "Medium", PROFILE.links.medium, "@kevin18patel"],
    [FiTwitter, "X / Twitter", PROFILE.links.x, "@kevinpatel27842"],
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line">
      <div className="glow pointer-events-none absolute -bottom-60 left-1/2 -z-10 h-[40rem] w-[40rem] -translate-x-1/2" />
      <div className="mx-auto grid max-w-page gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="text-accent">07</span> / contact
            </p>
            <h2 className="mt-5 font-serif text-5xl leading-[1.02] tracking-tight sm:text-7xl">
              Building something <em className="text-accent">that has to be right?</em>
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted">
              I&apos;m always up for talking about agentic systems, evaluation, retrieval or a role where
              those matter. The fastest way to reach me is email or LinkedIn.
            </p>
          </Reveal>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {socials.map(([Icon, label, href, handle]) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  download={href.endsWith(".pdf") ? "Kevin_Patel_Resume.pdf" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4"
                >
                  <span className="flex items-center gap-3 text-sm">
                    <Icon className="text-muted group-hover:text-accent" /> {label}
                  </span>
                  <span className="flex items-center gap-2 font-mono text-xs text-muted group-hover:text-ink">
                    {handle} <FiArrowUpRight />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="card p-6 sm:p-8">
            <p className="font-serif text-3xl">Send a note</p>
            <p className="mt-1 text-sm text-muted">Opens in your email app, ready to send.</p>
            <label className="mt-6 block">
              <span className="eyebrow">Your name</span>
              <input
                required
                value={form.name}
                onChange={update("name")}
                className="mt-2 w-full rounded-xl border border-line bg-bg/60 px-4 py-3 outline-none transition focus:border-accent"
                placeholder="Ada Lovelace"
              />
            </label>
            <label className="mt-5 block">
              <span className="eyebrow">Message</span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={update("message")}
                className="mt-2 w-full resize-none rounded-xl border border-line bg-bg/60 px-4 py-3 outline-none transition focus:border-accent"
                placeholder="We're hiring for…"
              />
            </label>
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:brightness-110"
            >
              Compose email
            </button>
          </form>
        </Reveal>
      </div>

      <footer className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-8 font-mono text-[11px] text-muted sm:px-8">
        <span>© {new Date().getFullYear()} Kevin Patel · Chicago</span>
        <span>Built with React, Tailwind &amp; Framer Motion</span>
        <a href="#top" className="hover:text-ink">
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}
