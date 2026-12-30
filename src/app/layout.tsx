import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/outfit";
import "@fontsource-variable/jetbrains-mono";
import { Ambient } from "@/components/Ambient";
import { CursorGlow } from "@/components/CursorGlow";
import { InteractionEffects } from "@/components/InteractionEffects";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProgressRail } from "@/components/ProgressRail";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sandeep Kumar — GenAI Developer",
    template: "%s · Sandeep Kumar",
  },
  description:
    "Personal portfolio of Sandeep Kumar, a B.Tech Computer Science and IT student building practical Generative AI applications.",
  applicationName: "Sandeep Kumar",
  authors: [{ name: "Sandeep Kumar" }],
  keywords: [
    "Sandeep Kumar",
    "GenAI Developer",
    "AI Engineer",
    "Generative AI",
    "RAG",
    "LangChain",
    "portfolio",
  ],
};

export const viewport: Viewport = {
  themeColor: "#050508",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Ambient />
        <CursorGlow />
        <InteractionEffects />
        <Navbar />
        <ProgressRail />
        {children}
        <Footer />
      </body>
    </html>
  );
}
