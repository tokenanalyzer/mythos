import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "./components/WhatsAppButton";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MYTHOS — Adil Hussain | AI Systems & Digital Product Studio",
  description:
    "Engineering production AI systems, autonomous agents, SaaS platforms, and high-craft digital products that scale.",
  keywords: [
    "AI Development",
    "AI Agents",
    "Web Development",
    "Next.js",
    "SaaS Architecture",
    "Automation Systems",
    "Adil Hussain",
    "MYTHOS",
  ],
  authors: [{ name: "Adil Hussain" }],
  creator: "Adil Hussain",
  openGraph: {
    title: "MYTHOS — Adil Hussain | AI Systems & Digital Product Studio",
    description:
      "Engineering production AI systems, autonomous agents, and digital products that scale.",
    type: "website",
    locale: "en_US",
    siteName: "MYTHOS",
  },
  twitter: {
    card: "summary_large_image",
    title: "MYTHOS — Adil Hussain",
    description:
      "Engineering production AI systems, autonomous agents, and digital products that scale.",
    creator: "@Husain3413",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-background text-white min-h-screen font-sans selection:bg-primary/25 selection:text-white">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
