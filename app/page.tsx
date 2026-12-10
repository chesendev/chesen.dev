import { About, Claim } from "./components/About";
import { CommandPalette } from "./components/CommandPalette";
import { Contact } from "./components/Contact";
import { maintenance } from "../content/site";
import { LazyEggs } from "./components/eggs/LazyEggs";
import { PrintFooter, PrintHeader, PrintSheet } from "./components/eggs/Print";
import { Fx } from "./components/Fx";
import { Hero } from "./components/Hero";
import { Maintenance } from "./components/Maintenance";
import { ModeGate } from "./components/ModeGate";
import { Nav } from "./components/Nav";
import { Work } from "./components/Work";

export default function Home() {
  if (maintenance.on)
    return (
      <ModeGate printable={<PrintSheet />}>
        <div id="site-root">
          <Maintenance />
        </div>
      </ModeGate>
    );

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
