import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bosona.agency"),
  title: {
    default: "Bosona — Building Scalable Software Systems",
    template: "%s | Bosona",
  },
  description:
    "We design and build reliable software, AI systems, and infrastructure for teams that value engineering excellence.",
  keywords: [
    "software engineering agency",
    "AI systems",
    "cloud infrastructure",
    "full-stack development",
    "DevOps",
    "platform engineering",
  ],
  authors: [{ name: "Bosona" }],
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.svg",
  },
  openGraph: {
    title: "Bosona — Building Scalable Software Systems",
    description:
      "We design and build reliable software, AI systems, and infrastructure for teams that value engineering excellence.",
    url: "https://bosona.agency",
    siteName: "Bosona",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bosona — Building Scalable Software Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bosona — Building Scalable Software Systems",
    description:
      "We design and build reliable software, AI systems, and infrastructure for teams that value engineering excellence.",
    images: ["/og-image.png"],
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
  alternates: {
    canonical: "https://bosona.agency",
  },
  other: {
    "theme-color": "#FAFAF8",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${interTight.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Bosona",
              url: "https://bosona.agency",
              email: "hi@bosona.agency",
              description:
                "Systems-first engineering team. We design and build reliable software, AI systems, and infrastructure.",
              foundingDate: "2025",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Tallinn",
                addressCountry: "GB",
              },
              serviceType: [
                "Software Engineering",
                "AI & Machine Learning",
                "Platform & DevOps Engineering",
                "UI/UX & Product Design",
                "Quality Engineering",
                "Product & Delivery",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Engineering Services",
                itemListElement: [
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Software Engineering", description: "Scalable system architecture, APIs, web & mobile applications" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI & Data Systems", description: "LLM applications, machine learning, data pipelines" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Platform & DevOps", description: "Cloud infrastructure, CI/CD, monitoring & reliability" } },
                ],
              },
              areaServed: "Worldwide",
              priceRange: "$$$$",
              sameAs: [],
            }),
          }}
        />
      </head>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
