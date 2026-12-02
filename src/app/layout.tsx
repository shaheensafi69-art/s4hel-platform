import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/app/globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "S4HEL LLC & Sarwari Trade LLC | US LLC Formation, UK LTD & Corporate Services",
  description: "Official Headquarters of S4HEL LLC and Sarwari Trade LLC (Kalispell, Montana). Directed by Sahel Salem (CEO) and Nik Mohammad Sarwari (Director of Operations) under Parent Company Safi International Capital Ltd. Premium Montana 0% Sales Tax LLCs, UK LTD Registration, Tier-1 US & European Banking, and Corporate Structuring.",
  keywords: [
    "S4HEL LLC", "Sarwari Trade LLC", "Nik Mohammad Sarwari", "S4HEL Company", "Montana LLC Formation", "Kalispell Montana",
    "Sahel Salem", "US LLC Formation", "UK LTD Registration", "Corporate Structuring", "Registered Agent Montana",
    "Tier 1 Banking", "Mercury Bank Relay Financial", "SEPA Instant", "FinCEN BOI Compliance",
    "Corporate Engineering", "Safi Global Ecosystem", "Safi International Capital Ltd"
  ],
  authors: [{ name: "Sahel Salem" }, { name: "Nik Mohammad Sarwari" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-6551903544426492" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6551903544426492"
          crossOrigin="anonymous"
          strategy="afterInteractive" 
        />
      </head>
      <body className="antialiased bg-[#07192F] text-slate-100 selection:bg-[#FF7A00] selection:text-white">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}