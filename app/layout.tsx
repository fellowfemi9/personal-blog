import type { Metadata, Viewport } from "next";
import "./globals.css";
import QuotePopup from "@/app/components/QuotePopup";
import BottomNav from "@/app/components/BottomNav";
import Sidebar from "@/app/components/Sidebar";
import { DisclaimerFooter } from "@/app/components/HealthDisclaimer";
import ServiceWorker from "@/app/components/ServiceWorker";
import { GUIDES, SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl, guidePath } from "@/lib/guides";

// Structured data for search engines and agents: the site, its guides, and the MCP endpoint.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      author: { "@type": "Person", name: "Janane Suresh" },
      hasPart: GUIDES.map((g) => ({
        "@type": "Article",
        headline: g.title,
        description: g.summary,
        keywords: g.topics.join(", "),
        url: absoluteUrl(guidePath(g)),
        encoding: { "@type": "MediaObject", encodingFormat: "text/markdown", contentUrl: absoluteUrl(guidePath(g)) + ".md" },
      })),
    },
    {
      "@type": "WebAPI",
      name: `${SITE_NAME} MCP server`,
      description: "Read-only Model Context Protocol server for searching and reading the Femi9 Power guides.",
      url: absoluteUrl("/mcp"),
      documentation: absoluteUrl("/agents"),
      provider: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://femi9power.com"),
  title: "Femi9 Power",
  description: "Femi9 Power — a personal blog by Janane Suresh",
  manifest: "/manifest.json",
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Femi9", statusBarStyle: "black" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets the bottom nav respect the iPhone home-indicator safe area
  themeColor: "#0d0520",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-gray-900 font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Sidebar />
        {/* On desktop, shift content right by sidebar width (w-60 = 15rem) */}
        <div className="md:pl-60">
          {children}
          <DisclaimerFooter />
        </div>
        <BottomNav />
        <QuotePopup />
        <ServiceWorker />
      </body>
    </html>
  );
}
