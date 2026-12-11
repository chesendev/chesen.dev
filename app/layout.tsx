import type { Metadata } from "next";
import { Cal_Sans, Geist, Geist_Mono } from "next/font/google";
import { about, profile, socials } from "../content/site";
import "./globals.css";

const calSans = Cal_Sans({
  weight: "400",
  variable: "--font-cal-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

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
      className={`${calSans.variable} ${geist.variable} ${geistMono.variable}`}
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
      </body>
    </html>
  );
}
