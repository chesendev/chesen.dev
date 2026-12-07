/**
 * Single source of truth for every word and link on the site.
 * Components render this; they do not own copy.
 */

import { RING_COUNT } from "../app/components/ring";

export const profile = {
  name: "Mehdi Osmanoğlu",
  firstName: "Mehdi",
  lastName: "Osmanoğlu",
  handle: "Chesen",
  domain: "chesen.dev",
  url: "https://chesen.dev",
  title: "Computer Science Student",
  headline: "Computer science student, year one",
  university: "Dokuz Eylül University",
  kicker: "Chesen · Computer Science Student",
  positioning:
    "Computer science student, building my backend foundations in public.",
  supporting:
    "C#/.NET backend at the core, aimed at fintech and AI integration. Computer Science at Dokuz Eylül University, one repo at a time.",
  subline: "C#/.NET backend at the core, aimed at fintech and AI integration.",
  education: "Dokuz Eylül University, Computer Science, 2025 to 2030",
  availability: "Available for collaboration",
  location: "İzmir, Türkiye",
  email: "hello@chesen.dev",
  description:
    "Mehdi Osmanoğlu (Chesen), computer science student at Dokuz Eylül University. C#/.NET backend at the core, aimed at fintech and AI integration.",
} as const;

export const socials = {
  github: { label: "GitHub", url: "https://github.com/chesendev" },
  linkedin: {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/mehdiosmanoglu",
  },
} as const;

export type Project = {
  index: string;
  name: string;
  stack: string;
  link?: { label: string; url: string };
  status?: string;
  problem: string;
  approach: string;
  learned: string;
};

export const projects: Project[] = [
  {
    index: "01",
    name: "chesen.dev",
    stack: "Next.js · TypeScript · Tailwind CSS",
    link: {
      label: "github.com/chesendev/chesen.dev",
      url: "https://github.com/chesendev/chesen.dev",
    },
    problem:
      "A portfolio has one job: prove you can build. A template proves the opposite. So the site itself became the first project: designed, built and deployed from zero, in public.",
    approach:
      "Next.js 16 with a typed content layer as the single source of truth, a keyboard-driven ⌘K palette and a generated metadata suite, statically exported and shipped to GitHub Pages through a CI pipeline.",
    learned:
      "Deploys fail in ways tutorials don't cover. When a CI helper silently overrode my Next config and flattened the routes, reading CDN cache headers taught me more than any doc did.",
  },
  {
    index: "02",
    name: "Source-based knowledge graph",
    status: "in progress · private repository",
    stack: "ASP.NET Core Web API · EF Core · PostgreSQL · pgvector (planned)",
    problem:
      "Information on a subject is scattered across books, archives and articles, and most summaries never say where a claim came from. I wanted a store where every record carries its source.",
    approach:
      "A topic-agnostic engine: entities, events and their relationships modelled in PostgreSQL through EF Core, served by an ASP.NET Core Web API, with an admin flow where every record is verified by hand and content is kept in multiple languages. Next: pgvector embeddings and a RAG assistant that answers only with citations. The first dataset is private; a public demo will use a neutral topic.",
    // TODO(owner): write this one yourself.
    learned: "TODO",
  },
  {
    index: "03",
    name: "iMirror",
    status: "just started",
    stack: ".NET 8 · WPF · Direct3D 11",
    link: {
      label: "github.com/chesendev/iMirror",
      url: "https://github.com/chesendev/iMirror",
    },
    problem:
      "Mirroring an iPhone screen to a Windows 11 PC over the air, with an app that stays light.",
    approach:
      "A lightweight, macOS-inspired Windows 11 app built with .NET 8 and WPF, drawing the mirrored frames with Direct3D 11.",
    // TODO(owner): write this one yourself.
    learned: "TODO",
  },
];

export const about = {
  claim: "Fundamentals practiced daily, not collected as résumé keywords.",
  paragraphs: [
    "I'm studying Computer Science at Dokuz Eylül University in İzmir — the 2025–2030 run, start to finish. The focus is simple: C#/.NET fundamentals practiced daily, not collected as résumé keywords.",
  ],
  languages: [
    { name: "Kurdish", level: "native" },
    { name: "Turkish", level: "native" },
    { name: "English", level: "upper-intermediate" },
    { name: "German", level: "learning" },
  ],
  toolbox: [
    "C# / .NET",
    "Java",
    "C++",
    "Python",
    "TypeScript",
    "SQL",
    "Git & GitHub",
    "Avalanche",
    "Photoshop",
  ],
  log: [
    { year: "2026", entry: "DevFest İzmir'26, staff" },
    { year: "2026", entry: "GDG İzmir, social media team" },
    { year: "2026", entry: "Avalanche Team1, collaborator" },
    { year: "2026", entry: "ODTÜ Blockchain Days, attendee" },
    { year: "2025", entry: "DevFest Istanbul, attendee" },
  ],
  // Grouped stack read by the redesign; the flat toolbox above goes with the old About.
  stack: [
    { group: "Core", items: "C# / .NET", note: "8-week C# track, written by hand" },
    { group: "This site", items: "TypeScript, Next.js, Tailwind CSS", note: "built and deployed from zero" },
    { group: "Also written", items: "Java, C++, Python, SQL" },
    { group: "Tools", items: "Git & GitHub, Photoshop" },
  ],
} as const;

export const now = [
  "GDG İzmir social media team. Staffed DevFest İzmir'26 in December.",
  "Avalanche Team1 collaborator, contributing to the ecosystem.",
  "Learning C# by writing it myself: an 8-week C# track plus a .NET-adapted AI engineering roadmap, with CS50 alongside.",
  "Experimenting with AI agents and a local LLM setup.",
  "Computer Science at Dokuz Eylül, year one.",
] as const;

export const nowUpdated = "updated Dec 2026";

// Footer line, split around the heart.
export const colophon = {
  before: "Designed and built with",
  after: "by Chesen, no template.",
} as const;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

// Small hidden touches. Dates are read in `timeZone`, on the client only.
export const eggs = {
  timeZone: "Europe/Istanbul",
  /** MM-DD, or "TODO" to switch the birthday touch off. */
  birthday: "07-14",
  markFullDay: { month: 3, day: RING_COUNT },
  console: {
    tagline: "built by hand, no template",
    hints: [
      "⌘K works. so does ↑↑↓↓←→←→BA. J K L work too.",
      "try printing this page.",
      "type chesen.help() for more.",
    ],
    help: [
      "chesen.help()      this list",
      "chesen.stack()     what I build with",
      "chesen.now()       what I'm doing now",
      "chesen.hire()      email + linkedin, email copied",
      "chesen.discover()  a summer route",
      "",
      "some commands don't show up until you type them exactly.",
      "try: git blame",
    ],
  },
  palette: {
    dotnet: "Build succeeded. 0 Warning(s). 0 Error(s).",
    blame: "it was me. every line.",
    sudo: "permission granted.",
    sudoBlocked: "permission granted. the email is in contact.",
    rm: "nice try.",
    flipSkipped: "flip skipped (reduced motion).",
    deutsch: "Ich lerne noch. 🙂",
  },
  /** Contact heading, cycled by clicking it. `ku` needs a native check. */
  greetings: [
    { lang: "en", text: "Say hello." },
    { lang: "tr", text: "Merhaba de." },
    { lang: "de", text: "Sag hallo." },
    { lang: "ku", text: "Silav bike." }, // VERIFY
  ],
  greetingButton: "say hello in another language",
  notFound: {
    human: "this route doesn't exist.",
  },
  print: {
    footer: "chesen.dev, printed from the site",
  },
  interrail: {
    name: "DiscoverEU",
    year: 2026,
    months: "Aug to Sep",
    stops: [
      { city: "Amsterdam", nights: 3 },
      { city: "Paris", nights: 3 },
      { city: "Nice", nights: 2 },
      { city: "Genoa", nights: 3 },
      { city: "Milan", nights: 1 },
      { city: "Bologna", nights: 3 },
      { city: "Florence", nights: 3 },
      { city: "Rome", nights: 5 },
    ],
  },
} as const;

