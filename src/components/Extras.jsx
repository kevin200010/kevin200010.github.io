import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { FiArrowRight, FiCommand, FiCopy, FiCheck, FiSearch } from "react-icons/fi";
import { COMPANIES, PROFILE, PROJECTS } from "../data";

/* Thin accent bar across the top that tracks reading progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent to-accent2"
    />
  );
}

/* Counts up from 0 to the number inside a string like "675+", "7.3×" or "60%". */
export function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const match = value.match(/^([^\d]*)([\d.]+)(.*)$/);
  const [shown, setShown] = useState(match && !reduce ? 0 : null);

  useEffect(() => {
    if (!match || reduce || !inView) return;
    const target = parseFloat(match[2]);
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1400);
      setShown(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  if (!match || shown === null) return <span ref={ref}>{value}</span>;
  const decimals = (match[2].split(".")[1] || "").length;
  return (
    <span ref={ref} aria-label={value}>
      {match[1]}
      {shown.toFixed(decimals)}
      {match[3]}
    </span>
  );
}

/* Endless strip of the teams Kevin has shipped with. */
export function Marquee() {
  const items = [...COMPANIES, ...COMPANIES];
  return (
    <div className="relative mt-10 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <p className="eyebrow mb-4 text-center">Shipped with</p>
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-14 hover:[animation-play-state:paused]">
        {items.map((c, i) => (
          <span
            key={`${c}-${i}`}
            aria-hidden={i >= COMPANIES.length}
            className="whitespace-nowrap font-serif text-3xl italic text-muted/70 transition hover:text-ink"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

/* Cursor-following light on cards: sets --mx/--my, read by .spotlight in CSS. */
export function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

/* ⌘K / Ctrl+K palette: jump to a section, open a project, copy the email. */
export function CommandPalette({ open, setOpen }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    const ext = (href) => () => window.open(href, "_blank", "noopener");
    return [
      { group: "Jump to", label: "Selected work", run: go("work") },
      { group: "Jump to", label: "Research: Ring Attention", run: go("research") },
      { group: "Jump to", label: "Experience", run: go("experience") },
      { group: "Jump to", label: "Writing & community", run: go("writing") },
      { group: "Jump to", label: "About & skills", run: go("about") },
      { group: "Jump to", label: "Contact", run: go("contact") },
      ...PROJECTS.filter((p) => p.links[0]).map((p) => ({
        group: "Open project",
        label: p.title,
        hint: "GitHub",
        run: ext(p.links[0].href),
      })),
      {
        group: "Actions",
        label: "Copy email address",
        hint: PROFILE.email,
        keep: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          } catch {
            window.location.href = `mailto:${PROFILE.email}`;
          }
        },
      },
      { group: "Actions", label: "Toggle light / dark theme", keep: true, run: () => document.getElementById("theme-toggle")?.click() },
      { group: "Actions", label: "Open LinkedIn", run: ext(PROFILE.links.linkedin) },
      { group: "Actions", label: "Open GitHub profile", run: ext(PROFILE.links.github) },
    ];
  }, []);

  const list = actions.filter((a) => (a.label + a.group).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const run = (a) => {
    a.run();
    if (!a.keep) setOpen(false);
  };

  const onKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(list.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && list[active]) {
      run(list[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  let lastGroup = "";
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <FiSearch className="text-muted" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKey}
                placeholder="Jump to a section, open a project…"
                className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
                aria-label="Search commands"
              />
              <kbd className="chip">esc</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2">
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches</li>}
              {list.map((a, i) => {
                const header = a.group !== lastGroup;
                lastGroup = a.group;
                return (
                  <li key={a.group + a.label}>
                    {header && <p className="eyebrow px-3 pb-1 pt-3">{a.group}</p>}
                    <button
                      onMouseEnter={() => setActive(i)}
                      onClick={() => run(a)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                        i === active ? "bg-accent/15 text-ink" : "text-ink/80"
                      }`}
                    >
                      <span>{a.label}</span>
                      <span className="flex items-center gap-2 font-mono text-[11px] text-muted">
                        {a.label === "Copy email address" && copied ? (
                          <span className="flex items-center gap-1 text-accent">
                            <FiCheck /> copied
                          </span>
                        ) : (
                          a.hint
                        )}
                        {a.label === "Copy email address" ? <FiCopy /> : <FiArrowRight />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useCommandKey(setOpen) {
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);
}

export function CommandHint({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted transition hover:border-accent hover:text-ink lg:flex"
      aria-label="Open command menu"
    >
      <FiCommand size={11} /> K
    </button>
  );
}

/* Dossier's generation pipeline, drawn as connected steps. */
export function Pipeline({ steps }) {
  return (
    <ol className="mt-6 flex flex-wrap items-center gap-y-3 font-mono text-[11px]">
      {steps.map((s, i) => (
        <li key={s.label} className="flex items-center">
          <span
            className={`rounded-md border px-2.5 py-1.5 ${
              s.kind === "llm"
                ? "border-accent2/50 bg-accent2/10 text-accent2"
                : s.kind === "check"
                  ? "border-accent/50 bg-accent/10 text-accent"
                  : "border-line text-ink/80"
            }`}
          >
            {s.label}
          </span>
          {i < steps.length - 1 && <span className="mx-1.5 text-muted">→</span>}
        </li>
      ))}
    </ol>
  );
}
