import type { Metadata, Viewport } from "next";
import {
  Host_Grotesk,
  Martian_Mono,
  Schibsted_Grotesk,
} from "next/font/google";
import { about, profile, socials } from "../content/site";
import { THEME_COLOR } from "./lib/theme";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  weight: "700",
  variable: "--font-host-grotesk",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Switzer Light Italic. Its licence keeps the files out of a public repository,
// so it comes from Fontshare's own embed and never from next/font/local.
const SWITZER_CSS =
  "https://api.fontshare.com/v2/css?f[]=switzer@301&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.description,
  keywords: [
    profile.name,
    profile.handle,
    profile.title,
    "Computer Science",
    "Backend Development",
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "Blockchain",
    "Avalanche",
    profile.university,
  ],
  authors: [{ name: profile.name, url: profile.url }],
  creator: profile.name,
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description: profile.positioning,
    url: profile.url,
    siteName: profile.domain,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: profile.name,
    description: profile.positioning,
  },
  robots: { index: true, follow: true },
};

// Follows the system theme until applyTheme() takes over.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR.daylight },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR.ember },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.handle,
  url: profile.url,
  email: `mailto:${profile.email}`,
  jobTitle: profile.title,
  description: profile.description,
  knowsAbout: [
    "Computer Science",
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "TypeScript",
    "Backend Development",
    "Blockchain",
    "Avalanche",
  ],
  knowsLanguage: about.languages.map((lang) => lang.name),
  alumniOf: [{ "@type": "CollegeOrUniversity", name: profile.university }],
  sameAs: [socials.github.url, socials.linkedin.url],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hostGrotesk.variable} ${schibstedGrotesk.variable} ${martianMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* restore display mode before first paint — zero flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var m=localStorage.getItem('chesen:mode');if(m){var d=document.documentElement;d.dataset.mode=m;var l=localStorage.getItem('chesen:lang');if(l)d.lang=l;}}catch(e){}`,
          }}
        />
        {/* restore ember/daylight theme before first paint — zero flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var p=new URLSearchParams(location.search).get('bg');var s='';try{s=localStorage.getItem('chesen:theme')||'';}catch(e){}var b=p==='daylight'||p==='ember'?p:s==='daylight'||s==='ember'?s:(matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'daylight':'ember');var d=document.documentElement;d.dataset.backdrop=b;d.style.colorScheme=b==='daylight'?'light':'dark';})();`,
          }}
        />
      </head>
      <body
        className="min-h-screen bg-background text-foreground antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div id="mode-veil" aria-hidden="true" />
        {children}
        {/* last in the body: a slow font host never holds back the page */}
        <link rel="stylesheet" href={SWITZER_CSS} />
      </body>
    </html>
  );
}
