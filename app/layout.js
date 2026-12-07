import { Barlow_Condensed, Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { SITE, SOCIALS } from "@/data/site";

const head = Montserrat({ subsets: ["latin"], variable: "--font-head", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-cond", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "RMI Machines International | Sewing Machine Manufacturer in Ludhiana",
    template: "%s | RMI Machines International",
  },
  description:
    "RMI Machines International (est. 1988) — manufacturer & exporter of domestic and industrial sewing machines, spare parts and hand tools from Ludhiana, Punjab, India.",
  keywords: ["sewing machine manufacturer Ludhiana", "RMI sewing machine", "tailor sewing machine", "industrial sewing machine", "zig-zag machine", "bag closer machine"],
  openGraph: {
    title: "RMI Machines International",
    description: "Sewing machines crafted for perfection — since 1988.",
    url: SITE.url,
    siteName: SITE.name,
    images: ["/images/hero_bg.png"],
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}${SITE.logo}`,
    foundingDate: String(SITE.founded),
    email: SITE.emails[0],
    telephone: SITE.phones[0].tel,
    address: { "@type": "PostalAddress", streetAddress: "2306/2, Main Market, Abdullapur Basti", addressLocality: "Ludhiana", addressRegion: "Punjab", postalCode: "141003", addressCountry: "IN" },
    sameAs: SOCIALS.map((s) => s.url),
  };

  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${cond.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
