import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, Noto_Sans_Bengali, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-noto-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.seeboard.online"),
  title: "SeeBoard — Ask anything. Watch it drawn and explained.",
  description:
    "SeeBoard is an AI whiteboard tutor that draws, animates and narrates a short lesson step by step — in English or Bangla. Circle what confuses you and ask again.",
  openGraph: {
    title: "SeeBoard — Ask anything. Watch it drawn and explained.",
    description:
      "An AI whiteboard tutor that teaches by drawing, not by walls of text. Circle what confuses you and ask again.",
    type: "website",
    url: "https://www.seeboard.online/",
    siteName: "SeeBoard",
    locale: "en_US",
  },
  alternates: { canonical: "/" },
  keywords: ["AI tutor", "whiteboard tutor", "SeeBoard", "learn by drawing", "Bangla AI tutor", "online learning Bangladesh"],
  robots: { index: true, follow: true },
  twitter: {
    card: "summary_large_image",
    title: "SeeBoard — Ask anything. Watch it drawn and explained.",
    description: "An AI whiteboard tutor that teaches by drawing, animating and narrating.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${playfair.variable} ${jakarta.variable} ${notoBengali.variable}`}
    >
      <body>
        {/* Set the theme before first paint: remembered choice, else system. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('seeboard-theme')||'system';var dark=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=dark?'dark':'light';document.documentElement.dataset.themeChoice=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "SeeBoard", url: "https://www.seeboard.online/", applicationCategory: "EducationalApplication", operatingSystem: "Web", description: "An AI whiteboard tutor that draws, animates and narrates a short lesson step by step, in English or Bangla.", offers: { "@type": "Offer", price: "0", priceCurrency: "BDT" } }) }} />
        {children}
      </body>
    </html>
  );
}
