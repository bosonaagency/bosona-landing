import {
  Nav,
  Hero,
  TrustStrip,
  Capabilities,
  About,
  SelectedWork,
  Process,
  Testimonials,
  FAQ,
  FinalCTA,
  Footer,
} from "@/components/organisms";
import { FAQ_ITEMS } from "@/lib/constants";

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://bosona.agency",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <Capabilities />
        {/* <About /> */}
        {/* <SelectedWork /> */}
        <Process />
        {/* <Testimonials /> */}
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
