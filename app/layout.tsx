import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tasklylist.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Taskly — Liste e todo, belle da usare",
    template: "%s | Taskly",
  },
  description:
    "Taskly è l'app per gestire liste e todo con interfaccia Liquid Glass su iPhone, assistente AI, liste condivise con gli amici e sincronizzazione anche offline. In test su TestFlight, Android in arrivo.",
  keywords: [
    "todo app",
    "gestione task",
    "produttività",
    "collaborativo",
    "ios",
    "liquid glass",
    "assistente ai",
    "open source",
    "task manager",
    "organizzazione",
    "lista attività",
    "lavoro di squadra",
    "testflight",
  ],
  authors: [{ name: "bale231", url: "https://github.com/bale231" }],
  creator: "bale231",
  publisher: "bale231",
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Taskly — Liste e todo, belle da usare",
    description:
      "Liste e todo con Liquid Glass, assistente AI e liste condivise. Richiedi l'accesso al test su iPhone: Android in arrivo.",
    type: "website",
    url: siteUrl,
    siteName: "Taskly",
    locale: "it_IT",
    images: [
      {
        url: "/logo-dark.png",
        alt: "Taskly — Liste e todo, belle da usare",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taskly — Liste e todo, belle da usare",
    description:
      "Liste e todo con Liquid Glass, assistente AI e liste condivise.",
    images: ["/logo-dark.png"],
    creator: "@bale231",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Taskly",
  url: siteUrl,
  description:
    "App per liste e todo con assistente AI, liste condivise e sincronizzazione offline.",
  applicationCategory: "ProductivityApplication",
  operatingSystem: "iOS",
  inLanguage: "it",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
  },
  author: {
    "@type": "Person",
    name: "bale231",
    url: "https://github.com/bale231",
  },
  featureList: [
    "Liste colorate e categorie",
    "Assistente AI",
    "Liste condivise con gli amici",
    "Funziona offline con sincronizzazione",
    "Scorciatoie Siri",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        {/* clip e non hidden: taglia le decorazioni che sporgono (su mobile
            allargavano la pagina) senza rompere gli elementi sticky. */}
        <main className="overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
