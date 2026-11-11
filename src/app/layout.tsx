import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "@/styles/globals.css";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MotionProvider } from "@/components/ui/Reveal";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "XYZ.Ltd | Architectural Design, Interior Design & Building Construction",
    template: "%s | XYZ.Ltd",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "XYZ.Ltd",
    "architectural design",
    "interior design",
    "landscape design",
    "building construction",
    "architectural drawings",
    "mechanical drawings",
    "residential architecture",
    "commercial architecture",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "XYZ.Ltd | Design. Plan. Build.",
    description: siteConfig.description,
    url: "/",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Contemporary architecture at dusk - XYZ.Ltd" }],
  },
  twitter: { card: "summary_large_image", title: "XYZ.Ltd | Design. Plan. Build.", description: siteConfig.description, images: ["/images/og-image.jpg"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  slogan: siteConfig.slogan,
  description: siteConfig.description,
  logo: `${siteConfig.url}/logos/xyz-logo-dark.svg`,
  email: siteConfig.contact.isPlaceholder ? undefined : siteConfig.contact.email,
  sameAs: [],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
