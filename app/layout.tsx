import type { Metadata, Viewport } from "next";
import { Fraunces, Noto_Sans_Tamil, Poppins } from "next/font/google";
import { site } from "@/content/site";
import { Providers } from "@/components/providers/Providers";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  display: "swap",
  variable: "--font-fraunces",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-poppins",
});
const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false, // only downloaded when Tamil text is shown
  variable: "--font-tamil",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: `%s | ${site.name.en}` },
  description: site.seo.description,
  keywords: site.seo.keywords,
  applicationName: site.name.en,
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name.en,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_IN",
    alternateLocale: ["ta_IN"],
    images: [{ url: `${site.url}${site.images.og}`, width: 1200, height: 630, alt: site.name.en }],
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description, images: [`${site.url}${site.images.og}`] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0F0F10" },
  ],
};

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": site.branches.list.map((b, i) => ({
    "@type": "Church",
    "@id": `${site.url}/#branch-${i + 1}`,
    name: `${site.name.en} – ${b.name.en}`,
    alternateName: site.name.ta,
    url: site.url,
    logo: `${site.url}${site.images.logo}`,
    image: `${site.url}${site.images.og}`,
    description: site.seo.description,
    telephone: b.phone,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.address.en,
      addressLocality: site.contact.city,
      addressRegion: site.contact.region,
      addressCountry: site.contact.country,
    },
    hasMap: b.mapsUrl,
    availableLanguage: ["English", "Tamil"],
    openingHoursSpecification: site.ministries.weekly.map((s) => ({
      "@type": "OpeningHoursSpecification",
      name: s.title.en,
      dayOfWeek: s.day === "daily" ? days : days[s.day],
      opens: s.start,
      closes: s.end,
    })),
    sameAs: [site.contact.instagram, site.contact.youtube],
  })),
};

// Applies the saved language before first paint (no flash of the wrong language)
const langScript = `try{var l=localStorage.getItem('lang');if(l==='ta'){document.documentElement.dataset.lang='ta';document.documentElement.lang='ta'}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-lang="en" className={`${fraunces.variable} ${poppins.variable} ${tamil.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        {/* Without JavaScript, show everything that would otherwise animate in */}
        <noscript>
          <style>{`[data-anim]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          <ScrollProgress />
          {children}
        </Providers>
      </body>
    </html>
  );
}
