import type { Metadata, Viewport } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { RouteLoader } from "@/components/route-loader";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SchoolJsonLd } from "@/components/json-ld";
import { school } from "@/data/school";
import { canon } from "@/lib/utils";

const display = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const inter = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(new URL(school.siteUrl).origin),
  title: {
    default: "Kanyakumari Public School | ICSE & ISC School in Kanyakumari",
    template: "%s | Kanyakumari Public School",
  },
  description:
    "Kanyakumari Public School (Kaypeeyes), Kottaram East: an English-medium ICSE & ISC co-educational school from Nursery to Grade 12, serving Kanyakumari since 1980. Admissions open 2027–28.",
  keywords: [
    "Kanyakumari Public School",
    "Kaypeeyes",
    "ICSE school Kanyakumari",
    "ISC school Kanyakumari",
    "best school in Kanyakumari",
    "English medium school Kottaram",
    "CISCE school Tamil Nadu",
    "school admission Kanyakumari 2027",
    "Nagercoil ICSE school",
  ],
  alternates: { canonical: canon("/") },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: school.name,
    title: "Kanyakumari Public School | ICSE & ISC School in Kanyakumari",
    description: "Rooted in excellence since 1980. ICSE & ISC education from Nursery to Grade 12. Admissions open 2027–28.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  category: "education",
};

export const viewport: Viewport = {
  themeColor: "#0b1528",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Providers>
          <ScrollProgress />
          <RouteLoader />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <MobileActionBar />
        </Providers>
        <SchoolJsonLd />
      </body>
    </html>
  );
}
