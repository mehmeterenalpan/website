import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

const site = {
  url: process.env.SITE_URL || "https://segv0.pw",
  name: process.env.SITE_NAME || "segv0",
  links: {
    x: "https://x.com/segv0",
    email: "mailto:me@segv0.pw"
  }
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`
  },
  description: "CTF write-up ve cybersecurity blog",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    title: site.name,
    description: "CTF write-up ve cybersecurity blog",
    url: site.url,
    siteName: site.name,
    locale: "tr_TR",
    type: "website"
  },
  other: { "theme-color": "#0b0b0c" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen">
        <header className="mx-auto max-w-2xl px-4 py-8 flex items-center justify-between">
          <Link href="/" className="font-semibold text-lg">{site.name}</Link>
          <nav className="flex gap-5 text-sm">
            <Link href="/blog">Blog</Link>
            <Link href="/writeups">Writeups</Link>
            <Link href="/feed.xml" target="_blank">RSS</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mx-auto max-w-2xl px-4 py-16 opacity-70 text-sm">
          <div className="flex items-center justify-between">
            <p>© {new Date().getFullYear()} {site.name}</p>
            <div className="flex gap-4">
              <Link href={site.links.x} target="_blank">X/Twitter</Link>
              <Link href={site.links.email}>Email</Link>
              <Link href="/feed.xml">RSS</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
