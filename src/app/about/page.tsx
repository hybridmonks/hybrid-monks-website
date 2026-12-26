import type { Metadata } from "next";
import { WhiteLabel } from "@/components/ui/white-label";
import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { DartField } from "@/components/motion/dart-field";
import { MotionController } from "@/components/motion/motion-controller";
import { Header } from "@/components/navigation/header";
import { AboutScene } from "@/components/sections/about-scene";
import { EnquirySection } from "@/components/sections/enquiry";
import { Team } from "@/components/sections/team";
import { TrackRecord } from "@/components/sections/track-record";
import { ButtonLink } from "@/components/ui/button";
import { about, principles, story } from "@/data/about";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: about.title,
  description: about.description,
  alternates: { canonical: about.path },
  openGraph: { type: "website", siteName: site.name, title: about.title, description: about.description, url: about.path, images: ["/og/hybrid-monks.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: about.title,
      description: about.description,
      url: `${site.url}${about.path}`,
      mainEntity: {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: `${site.url}/`,
        logo: `${site.url}/brand/logos/hybrid-monks-primary-horizontal-blue.webp`,
        description: site.description,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "About us", item: `${site.url}${about.path}` },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="on-dark relative isolate overflow-hidden bg-abyss text-white">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(48rem_36rem_at_82%_55%,#075bff_0%,#0636a8_42%,transparent_75%)] opacity-70" />
          <DartField strength={0.9} className="-z-10 [mask-image:linear-gradient(90deg,transparent_30%,#000)]" />
          <div className="shell grid items-center gap-12 pt-6 pb-14 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-20">
            <div>
              <nav aria-label="Breadcrumb">
                <ol className="flex gap-2 text-sm text-mist">
                  <li><Link href="/" className="inline-block py-2 hover:text-white">Home</Link></li>
                  <li aria-hidden className="py-2">/</li>
                  <li aria-current="page" className="py-2">About us</li>
                </ol>
              </nav>
              <h1 className="rise mt-6 text-[2.625rem] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-6xl lg:text-[3.5rem]">
                Your clients see your agency. <span className="block font-light">We&apos;re the <WhiteLabel /> team behind it.</span>
              </h1>
              <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-white/85 [--i:1]">
                Hybrid Monks is a white-label delivery partner for agencies. We design, build and market under your
                brand, so you can take on more work without hiring for every skill.
              </p>
              <div className="rise mt-8 flex flex-col gap-3 [--i:2] sm:flex-row">
                <ButtonLink href="#enquiry">Discuss Your Project</ButtonLink>
                <ButtonLink href="#team" variant="secondary">Meet the Team</ButtonLink>
              </div>
            </div>
            <AboutScene className="rise mx-auto w-full max-w-xl [--i:2]" />
          </div>
        </section>

        <TrackRecord />

        <section className="section bg-surface">
          <div className="shell grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <h2 data-reveal="" className="title">Why Hybrid Monks exists</h2>
            <div data-reveal="" className="max-w-2xl space-y-6 text-lg leading-relaxed text-slate">
              {story.map((p, i) => (
                <p key={p} className={i === 0 ? "text-2xl leading-snug font-semibold tracking-[-0.02em] text-navy" : undefined}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <Team />

        <section className="on-dark section bg-navy text-white">
          <div className="shell">
            <h2 data-reveal="" className="title max-w-3xl">What you can hold us to</h2>
            <ul className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
              {principles.map((p, i) => (
                <li key={p.title} data-reveal="" style={{ "--i": i % 2 } as React.CSSProperties} className="border-t border-white/25 pt-6">
                  <h3 className="text-2xl font-bold tracking-[-0.025em]">{p.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-mist">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <EnquirySection />
      </main>
      <Footer />
      <MotionController />
    </>
  );
}
