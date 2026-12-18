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
  title: "Ansh Jadhav — Full Stack Developer",
  description:
    "Portfolio of Ansh Jadhav. Full-stack developer crafting beautiful, scalable web applications with modern technologies.",
  keywords: [
    "Full Stack Developer",
    "Web Developer",
    "React",
    "Next.js",
    "Portfolio",
    "Ansh Jadhav",
  ],
  applicationName: "Ansh Jadhav",
  authors: [{ name: "Ansh Jadhav", url: getSiteUrl() }],
  creator: "Ansh Jadhav",
  openGraph: {
    title: "Ansh Jadhav — Full Stack Developer",
    description:
      "Full-stack developer crafting beautiful, scalable web applications.",
    type: "website",
    url: getSiteUrl(),
    siteName: "Ansh Jadhav",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ansh Jadhav — Full Stack Developer",
    description:
      "Full-stack developer crafting beautiful, scalable web applications.",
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
        "Portfolio of Ansh Jadhav. Full-stack developer crafting beautiful, scalable web applications.",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Ansh Jadhav",
      url: siteUrl,
      jobTitle: "Full Stack Developer",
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
