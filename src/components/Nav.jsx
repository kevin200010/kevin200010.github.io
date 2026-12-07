import { useEffect, useState } from "react";
import { FiMoon, FiSun, FiMenu, FiX, FiDownload } from "react-icons/fi";
import { PROFILE } from "../data";
import { CommandHint } from "./Extras";

const LINKS = [
  ["work", "Work"],
  ["research", "Research"],
  ["experience", "Experience"],
  ["writing", "Writing"],
  ["about", "About"],
];

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "dark",
  );
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage can be unavailable; the toggle still works for this visit */
    }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Nav({ onPalette }) {
  const [theme, toggle] = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-baseline gap-2" aria-label="Kevin Patel, home">
          <span className="font-serif text-2xl italic">Kevin Patel</span>
          <span className="hidden h-1.5 w-1.5 rounded-full bg-accent sm:inline-block" />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`relative text-sm transition hover:text-ink ${active === id ? "text-ink" : "text-muted"}`}
            >
              {label}
              <span
                className={`absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition ${
                  active === id ? "opacity-100" : "opacity-0"
                }`}
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <CommandHint onClick={onPalette} />
          <button
            id="theme-toggle"
            onClick={toggle}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-ink"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={theme === "dark" ? "Editorial (light)" : "Lab (dark)"}
          >
            {theme === "dark" ? <FiSun size={15} /> : <FiMoon size={15} />}
          </button>
          <a
            href={PROFILE.resume}
            download="Kevin_Patel_Resume.pdf"
            className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition hover:opacity-85 sm:inline-flex"
          >
            <FiDownload size={14} /> Resume
          </a>
          <button
            className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <FiX size={16} /> : <FiMenu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line px-5 pb-5 md:hidden">
          <a
            href={PROFILE.resume}
            download="Kevin_Patel_Resume.pdf"
            className="flex items-center gap-2 border-b border-line py-3 font-serif text-2xl"
          >
            <FiDownload size={18} /> Resume (PDF)
          </a>
          {[...LINKS, ["contact", "Contact"]].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 font-serif text-2xl"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
