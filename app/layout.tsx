import type { Metadata, Viewport } from "next";
import "./globals.css";
import QuotePopup from "@/app/components/QuotePopup";
import BottomNav from "@/app/components/BottomNav";
import Sidebar from "@/app/components/Sidebar";
import { DisclaimerFooter } from "@/app/components/HealthDisclaimer";
import ServiceWorker from "@/app/components/ServiceWorker";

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
