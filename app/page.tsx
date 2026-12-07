import { About, Claim } from "./components/About";
import { CommandPalette } from "./components/CommandPalette";
import { Contact } from "./components/Contact";
import { Eggs } from "./components/eggs/Eggs";
import { Fx } from "./components/Fx";
import { Hero } from "./components/Hero";
import { ModeGate } from "./components/ModeGate";
import { Nav } from "./components/Nav";
import { Work } from "./components/Work";

export default function Home() {
  return (
    <ModeGate>
      <div id="site-root">
        <a href="#work" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="top">
          <Hero />
          <Claim />
          <Work />
          <About />
        </main>
        <Contact />
        <CommandPalette />
        <Fx />
        <Eggs />
      </div>
    </ModeGate>
  );
}
