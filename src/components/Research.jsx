import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { RING_RESULTS } from "../data";
import { ExtLink, Reveal, Section } from "./ui";

const MAX = 28;

export default function Research() {
  const reduce = useReducedMotion();
  return (
    <Section
      id="research"
      index="03"
      title={
        <>
          Spotlight: can Ring Attention <em className="text-accent">make long RAG prompts fast?</em>
        </>
      }
      intro="Long-context RAG spends most of its time before the first token. I split the prefill across devices in a ring, measured each device's real share of the work on Qwen3-4B, and checked that the output did not change."
    >
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="spotlight card p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-serif text-2xl">Time to first token, {RING_RESULTS.tokens}</h3>
            <div className="flex gap-4 font-mono text-[11px] text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-3 rounded-sm bg-accent" /> zigzag
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-3 rounded-sm bg-muted/40" /> contiguous
              </span>
            </div>
          </div>

          <div className="mt-8 space-y-6" role="img" aria-label="Bar chart: TTFT falls from 27.9 seconds on 1 device to 3.8 seconds on 8 devices with zigzag sharding">
            {RING_RESULTS.rows.map((r, i) => (
              <div key={r.devices} className="grid grid-cols-[4.5rem_1fr] items-center gap-4">
                <div className="font-mono text-xs text-muted">
                  {r.devices} {r.devices === 1 ? "device" : "devices"}
                </div>
                <div className="space-y-1.5">
                  {[
                    ["zigzag", r.zigzag, "bg-accent"],
                    ["contiguous", r.contiguous, "bg-muted/35"],
                  ].map(([k, val, color]) => (
                    <div key={k} className="flex items-center gap-3">
                      <div className="h-3 flex-1 overflow-hidden rounded-full bg-line/50">
                        <motion.div
                          className={`h-full origin-left rounded-full ${color}`}
                          style={{ width: `${(val / MAX) * 100}%` }}
                          initial={reduce ? false : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                      <span className={`w-14 text-right font-mono text-xs ${k === "zigzag" ? "text-ink" : "text-muted"}`}>
                        {val.toFixed(1)}s
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 font-mono text-[11px] leading-relaxed text-muted">
            Qwen3-4B (4-bit), MLX, Apple M5 Pro. Multi-device times = slowest device&apos;s measured per-layer
            time + unhidden K/V transfer at 5 GB/s. Real multi-process ring implemented and tested separately.
          </p>
        </Reveal>

        <div className="grid gap-5">
          {[
            ["7.3×", "faster on 8 devices", "91% scaling efficiency at 32k tokens."],
            ["5.0× → 7.3×", "from zigzag sharding", "Causal attention overloads the last device; zigzag balances it."],
            ["÷ N", "KV memory per device", "4.8 GB → 1.2 GB per device on 4 devices at 32k."],
          ].map(([v, l, d], i) => (
            <Reveal key={l} delay={0.08 * i} className="spotlight card p-6">
              <div className="font-serif text-4xl text-accent">{v}</div>
              <div className="mt-1 text-sm text-ink">{l}</div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
            </Reveal>
          ))}
          <Reveal delay={0.24}>
            <ExtLink
              href="https://github.com/kevin200010/ring-attention-ttft"
              className="group flex items-center justify-between rounded-2xl border border-line px-6 py-5 transition hover:border-accent"
            >
              <span>
                <span className="block text-sm font-medium">Methodology, raw data &amp; code</span>
                <span className="font-mono text-[11px] text-muted">github.com/kevin200010/ring-attention-ttft</span>
              </span>
              <FiArrowUpRight className="text-xl transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </ExtLink>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
