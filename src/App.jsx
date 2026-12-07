import { useState } from "react";
import Nav from "./components/Nav";
import { CommandPalette, ScrollProgress, useCommandKey, useSpotlight } from "./components/Extras";
import Hero from "./components/Hero";
import { Now, Work } from "./components/Work";
import Research from "./components/Research";
import { About, Contact, Experience, Writing } from "./components/Story";

export default function App() {
  const [palette, setPalette] = useState(false);
  useCommandKey(setPalette);
  useSpotlight();
  return (
    <div className="overflow-x-clip">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to work
      </a>
      <ScrollProgress />
      <Nav onPalette={() => setPalette(true)} />
      <CommandPalette open={palette} setOpen={setPalette} />
      <main>
        <Hero />
        <Now />
        <Work />
        <Research />
        <Experience />
        <Writing />
        <About />
        <Contact />
      </main>
    </div>
  );
}
