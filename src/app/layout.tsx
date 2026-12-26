import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import ChatWidget from "@/components/ChatWidget";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { site } from "@/data/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

const description =
  "Aliza Ghaffar builds AI agents that get real work done. Agentic AI and full-stack developer in Karachi, studying BS Artificial Intelligence at SMIU.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Aliza Ghaffar | AI agents and full-stack development",
    template: "%s | Aliza Ghaffar",
  },
  description,
  authors: [{ name: "Aliza Ghaffar" }],
  openGraph: {
    siteName: "Aliza Ghaffar",
    type: "website",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: "index, follow",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E1116",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript runs, before first paint. Scroll reveals only hide
            content when this class is present, so without JavaScript everything shows. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-svh flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-bg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <RevealObserver />
        <ChatWidget />
      </body>
    </html>
  );
}
