import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

export function Section({ id, index, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`mx-auto max-w-page px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <Reveal className="mb-12 grid gap-4 md:grid-cols-[12rem_1fr] md:gap-10">
        <div className="eyebrow pt-3">
          <span className="text-accent">{index}</span> / {id}
        </div>
        <div>
          <h2 className="font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{intro}</p>}
        </div>
      </Reveal>
      {children}
    </section>
  );
}

export function ExtLink({ href, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
