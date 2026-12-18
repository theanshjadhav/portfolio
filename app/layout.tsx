import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import { getSiteUrl } from "./lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  title: "Ansh Jadhav — AI Full-Stack Developer",
  description:
    "Ansh Jadhav builds AI agents, automates deployments and develops full-stack applications with Next.js, NestJS and Python.",
  keywords: [
    "AI Full-Stack Developer",
    "AI agents",
    "n8n",
    "RAG",
    "React",
    "Next.js",
    "Portfolio",
    "Ansh Jadhav",
  ],
  applicationName: "Ansh Jadhav",
  authors: [{ name: "Ansh Jadhav", url: getSiteUrl() }],
  creator: "Ansh Jadhav",
  openGraph: {
    title: "Ansh Jadhav — AI Full-Stack Developer",
    description:
      "Ansh Jadhav builds AI agents, automates deployments and develops full-stack applications with Next.js, NestJS and Python.",
    type: "website",
    url: getSiteUrl(),
    siteName: "Ansh Jadhav",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ansh Jadhav — AI Full-Stack Developer",
    description:
      "Ansh Jadhav builds AI agents, automates deployments and develops full-stack applications with Next.js, NestJS and Python.",
  },
  other: {
    "theme-color": "#ffffff",
  },
};

const siteUrl = getSiteUrl();
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Ansh Jadhav",
      description:
        "Ansh Jadhav builds AI agents, automates deployments and develops full-stack applications with Next.js, NestJS and Python.",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Ansh Jadhav",
      url: siteUrl,
      jobTitle: "AI Full-Stack Developer",
      sameAs: [
        "https://github.com/theanshjadhav",
        "https://linkedin.com/in/anshjadhav",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
