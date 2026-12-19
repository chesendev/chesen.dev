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
    "Java and Spring Boot backend at the core. Computer Science at Dokuz Eylül University, one repo at a time.",
  subline: "Java and Spring Boot backend at the core.",
  education: "Dokuz Eylül University, Computer Science, 2025 to 2030",
  availability: "Available for collaboration",
  location: "İzmir, Türkiye",
  email: "hello@chesen.dev",
  description:
    "Mehdi Osmanoğlu (Chesen), computer science student at Dokuz Eylül University. Java and Spring Boot backend at the core.",
} as const;

/**
 * Maintenance mode. `on: true` swaps the home page for a single screen while
 * the site is being reworked; `false` brings the full site back as it was.
 */
export const maintenance = {
  on: false,
  status: "under maintenance",
  heading: "rebuilding, back soon.",
  body: "A lot is changing on this site right now. Email still works in the meantime.",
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
  /** Single short word for GlassBadge (e.g. "New"). */
  badge?: string;
  problem: string;
  approach: string;
  /** Optional: the row is left out until there is something to say. */
  learned?: string;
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
  },
  {
    index: "03",
    name: "iMirror",
    badge: "New",
    stack: ".NET 10 · WPF · Direct3D 11",
    link: {
      label: "github.com/chesendev/iMirror",
      url: "https://github.com/chesendev/iMirror",
    },
    problem:
      "Mirroring an iPhone screen to a Windows 11 PC over the air, with an app that stays light.",
    approach:
      "A lightweight, macOS-inspired Windows 11 app built with .NET 10 and WPF, drawing the mirrored frames with Direct3D 11.",
  },
];

export const about = {
  claim: "Fundamentals practiced daily, not collected as résumé keywords.",
  languages: [
    { name: "Kurdish", level: "native" },
    { name: "Turkish", level: "native" },
    { name: "English", level: "upper-intermediate" },
    { name: "German", level: "learning" },
  ],
  log: [
    { year: "2026", entry: "DevFest İzmir'26, staff" },
    { year: "2026", entry: "GDG İzmir, social media team" },
    { year: "2026", entry: "Avalanche Team1, collaborator" },
    { year: "2026", entry: "ODTÜ Blockchain Days, attendee" },
    { year: "2025", entry: "DevFest Istanbul, attendee" },
  ],
  // Grouped by what it is used for; every item also appears in a project or in now.
  stack: [
    { group: "Backend", items: "Java, Spring Boot", note: "learning now, written by hand" },
    { group: "Data", items: "PostgreSQL, SQL", note: "pgvector planned" },
    { group: "Testing", items: "JUnit 5, Testcontainers" },
    { group: "Web", items: "TypeScript, Next.js, Tailwind CSS", note: "this site, built and deployed from zero" },
    { group: "Tools", items: "Git & GitHub, GitHub Actions, Docker, Photoshop" },
  ],
} as const;

export const now = [
  "GDG İzmir social media team. Staffed DevFest İzmir'26 in December.",
  "Avalanche Team1 collaborator, contributing to the ecosystem.",
  "Learning Java and Spring Boot by writing it myself, with PostgreSQL, Docker, JUnit 5 and Testcontainers alongside.",
  "Building the things I need or enjoy myself, with AI, automation and agents.",
  "Practicing technical English every day.",
  "Computer Science at Dokuz Eylül, year one.",
] as const;

export const nowUpdated = "updated Dec 2026";

// Button and link labels.
export const actions = {
  emailMe: "email me",
  github: "github",
  copy: "copy",
  copying: "copying",
  copied: "copied",
  copyLabel: "Copy email address",
  switchToLight: "Switch to light theme",
  switchToDark: "Switch to dark theme",
  toggleTheme: "Toggle theme",
  openPalette: "Open command palette",
  navLabel: "Primary",
  workLabel: "Projects",
  previousProject: "Previous project",
  nextProject: "Next project",
  closeProject: "Close project",
  notificationsLabel: "Notifications",
  close: "close",
} as const;

// Command palette / GlassSearch labels and layer names.
export const palette = {
  label: "Command palette",
  placeholder: "Search sections, projects, commands…",
  empty: "No matching results.",
  layers: {
    sections: "Sections",
    projects: "Projects",
    commands: "Commands",
    links: "Links",
  },
  items: {
    top: "Top",
    copyEmail: "Copy email",
    copyEmailOk: "Email copied.",
    copyEmailBlocked: "Clipboard blocked. Email is in contact.",
    barrelRoll: "Do a barrel roll",
  },
} as const;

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
      "chesen.story()     how the site uses color",
      "",
      "some commands don't show up until you type them exactly.",
      "try: git blame",
    ],
  },
  palette: {
    mvnw: "BUILD SUCCESS. Started Application in 0.404 seconds.",
    blame: "it was me. every line.",
    sudo: "permission granted.",
    sudoBlocked: "permission granted. the email is in contact.",
    rm: "nice try.",
    flipSkipped: "flip skipped (reduced motion).",
    deutsch: "Ich lerne noch. 🙂",
  },
  /** Contact heading, cycled by clicking it. */
  greetings: [
    { lang: "en", text: "Say hello." },
    { lang: "tr", text: "Merhaba de." },
    { lang: "de", text: "Sag hallo." },
    { lang: "ku", text: "Silav bide." },
  ],
  greetingButton: "say hello in another language",
  notFound: {
    human: "this route doesn't exist.",
    backHome: "back home",
  },
  /** Accent color notes for the console, command palette, and footer. */
  orange: {
    /** `chesen.story()`, one console line each. */
    story: [
      "Each theme uses one accent color.",
      "It highlights the primary button, links, and list numbers.",
      "Keyboard focus has its own color token.",
    ],
    /** Toast for the hidden ⌘K command `orange` / `why orange`. */
    palette: "The accent draws attention to the primary action.",
    /** Quiet line under the footer colophon; screen only. */
    footer: "One accent per theme.",
  },
  overdrive: "overdrive for 8s. the orange will be back.",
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

