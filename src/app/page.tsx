import type { Metadata } from "next";
import { Blog } from "@/components/sections/blog";
import { EnquirySection } from "@/components/sections/enquiry";
import { Facts } from "@/components/sections/facts";
import { Engagement } from "@/components/sections/engagement";
import { Faqs } from "@/components/sections/faqs";
import { Hero } from "@/components/sections/hero";
import { Partners } from "@/components/sections/partners";
import { Platforms } from "@/components/sections/platforms";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Split } from "@/components/sections/split";
import { TrackRecord } from "@/components/sections/track-record";
import { Why } from "@/components/sections/why";
import { Footer } from "@/components/layout/footer";
import { MotionController } from "@/components/motion/motion-controller";
import { Header } from "@/components/navigation/header";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/brand/logos/hybrid-monks-primary-horizontal-blue.webp`,
      description: site.description,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: `${site.url}/`,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Partners />
        <TrackRecord />
        <Facts />
        <Services />
        <Split />
        <Why />
        <Process />
        <Engagement />
        {/* Case studies go here once the owner supplies verified, permitted work. */}
        <Platforms />
        <Blog />
        <Faqs />
        <EnquirySection />
      </main>
      <Footer />
      <MotionController />
    </>
  );
}
