import type { Metadata } from "next";
import { Playfair_Display, Inter, Space_Mono, Allura, Libre_Baskerville, PT_Serif, Cormorant_Garamond, Cormorant, Andada_Pro } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import Loader from "@/components/ui/Loader";
import CustomCursor from "@/components/ui/CustomCursor";
import SlideshowProvider from "@/components/ui/SlideshowProvider";
import { ThemeProvider } from "@/components/ui/ThemeContext";
import "./globals.css";

// Change this single value to switch the site's body font. Options:
// "playfair" | "baskerville" 
const ACTIVE_BODY_FONT: string = "baskerville";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// Candidate Body Fonts
const fontCandidatePlayfair = Playfair_Display({ subsets: ["latin"], variable: "--font-candidate-playfair", display: "swap" });
const fontCandidateBaskerville = Libre_Baskerville({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-candidate-baskerville", display: "swap" });
const fontCandidatePtSerif = PT_Serif({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-candidate-ptserif", display: "swap" });
const fontCandidateCormorantGaramond = Cormorant_Garamond({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-candidate-cormorantgaramond", display: "swap" });
const fontCandidateCormorant = Cormorant({ subsets: ["latin"], variable: "--font-candidate-cormorant", display: "swap" });
const fontCandidateAndadaPro = Andada_Pro({ subsets: ["latin"], variable: "--font-candidate-andadapro", display: "swap" });
const fontCandidateInter = Inter({ subsets: ["latin"], variable: "--font-candidate-inter", display: "swap" });

const BODY_FONT_MAP: Record<string, { className: string; cssVar: string }> = {
  playfair: { className: fontCandidatePlayfair.variable, cssVar: "--font-candidate-playfair" },
  baskerville: { className: fontCandidateBaskerville.variable, cssVar: "--font-candidate-baskerville" },
  ptserif: { className: fontCandidatePtSerif.variable, cssVar: "--font-candidate-ptserif" },
  cormorantgaramond: { className: fontCandidateCormorantGaramond.variable, cssVar: "--font-candidate-cormorantgaramond" },
  cormorant: { className: fontCandidateCormorant.variable, cssVar: "--font-candidate-cormorant" },
  andadapro: { className: fontCandidateAndadaPro.variable, cssVar: "--font-candidate-andadapro" },
  inter: { className: fontCandidateInter.variable, cssVar: "--font-candidate-inter" },
};

const activeBodyFont = BODY_FONT_MAP[ACTIVE_BODY_FONT] || BODY_FONT_MAP["ptserif"];

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const allura = Allura({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-signature",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditi Soni | Software Engineer Portfolio",
  description: "Aditi Soni is a software engineer working across React, full-stack web development and multimodal AI training data.",
  openGraph: {
    title: "Aditi Soni | Software Engineer Portfolio",
    description: "Software engineer working across React, full-stack web development and multimodal AI training data.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "/media/favicon.png",
    shortcut: "/media/favicon.png",
    apple: "/media/favicon.png",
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
      className={`${playfair.variable} ${activeBodyFont.className} ${spaceMono.variable} ${allura.variable} antialiased`}
      style={{ "--font-body": `var(${activeBodyFont.cssVar})` } as React.CSSProperties}
    >
      <body className="bg-paper text-ink font-body min-h-full flex flex-col selection:bg-ink selection:text-paper">
        {/*
          Loader sits above all content (z-index 9999) and peels upward once assets are ready.
        */}
        <Loader />
        {/*
          CustomCursor sits outside SlideshowProvider — it only needs mouse events,
          not slideshow context, and should never be inside a transformed container.
        */}
        <CustomCursor />
        {/*
          SlideshowProvider manages slide state and wheel interception globally.
          Nav and SlideshowViewport (in {children} → page.tsx) access its context.
        */}
        <ThemeProvider>
          <SlideshowProvider>
            {children}
          </SlideshowProvider>
        </ThemeProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
