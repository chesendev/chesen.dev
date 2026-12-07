import { About, Claim } from "./components/About";
import { CommandPalette } from "./components/CommandPalette";
import { Contact } from "./components/Contact";
import { LazyEggs } from "./components/eggs/LazyEggs";
import { PrintFooter, PrintHeader, PrintSheet } from "./components/eggs/Print";
import { Fx } from "./components/Fx";
import { Hero } from "./components/Hero";
import { ModeGate } from "./components/ModeGate";
import { Nav } from "./components/Nav";
import { Work } from "./components/Work";

export default function Home() {
  return (
    <ModeGate printable={<PrintSheet />}>
      <div id="site-root">
        <a href="#work" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="top">
          <PrintHeader />
          <Hero />
          <Claim />
          <Work />
          <About />
        </main>
        <Contact />
        <PrintFooter />
        <CommandPalette />
        <Fx />
        <LazyEggs />
      </div>
    </ModeGate>
  );
}
