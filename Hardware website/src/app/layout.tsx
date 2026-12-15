import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import { ConsentProvider } from "@/components/ConsentProvider";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { FluidCursor } from "@/components/FluidCursor";
import { ThemeProvider } from "@/components/ThemeProvider";
import { BUSINESS_INFO } from "@/data/business";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--f-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--f-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--f-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#F7F8FA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title:
    "Agarwal Hardware | Window Frames, False Ceiling & Architectural Hardware in Guwahati",
  description:
    "Trusted architectural hardware, aluminium window frame sections, false ceiling GI grids & gypsum, soft-close channels, hydraulic hinges, mortice handles, plumbing & power tools in Dr. B.K. Kakati Road, Ulubari, Guwahati.",
  icons: {
    icon: "/images/agarwal-logo-mark.png",
  },
  keywords: [
    "Agarwal Hardware Guwahati",
    "False ceiling materials Guwahati",
    "Aluminium window frame hardware Ulubari",
    "GI ceiling channel gypsum Guwahati",
    "Hardware store Ulubari Guwahati",
    "Dr B.K. Kakati Road hardware",
    "Wholesale hardware Guwahati",
    "Modular kitchen fittings Guwahati",
    "Architectural hardware Assam",
  ],
  openGraph: {
    title:
      "Agarwal Hardware — Window Frames, False Ceiling & Hardware in Ulubari, Guwahati",
    description:
      "2000+ SKUs of aluminium window frames, false ceiling GI grids & panels, channels, hinges, handles, plumbing & tools at wholesale & retail rates in Guwahati.",
    type: "website",
    locale: "en_IN",
    siteName: "Agarwal Hardware",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    name: BUSINESS_INFO.name,
    telephone: "+91-92070-16976",
    email: BUSINESS_INFO.contact.email,
    taxID: BUSINESS_INFO.gstin,
    foundingDate: BUSINESS_INFO.estdYear,
    description:
      "Wholesaler, retailer, and contractor supplier of aluminium window frames, false ceiling GI grids & panels, architectural hardware, modular kitchen fittings, locks, handles, profiles, plumbing, power tools, and waterproofing in Guwahati.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dr. B.K. Kakati Road (Opposite Guru Nanak School), Ulubari / Sarabhati Area",
      addressLocality: "Guwahati",
      addressRegion: "Assam",
      postalCode: "781008",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('ah_theme_v1');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#F7F8FA] text-[#172B4E] antialiased selection:bg-[#D6AF38]/25 selection:text-[#172B4E] dark:bg-[#091326] dark:text-[#F5F7FA] dark:selection:text-[#FAF3DB]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#172B4E] focus:px-5 focus:py-2.5 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider>
          <ConsentProvider>
            <FluidCursor />
            {children}
            <CookieConsentBanner />
          </ConsentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
