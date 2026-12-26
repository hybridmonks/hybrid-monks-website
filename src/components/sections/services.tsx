import { Layers } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { getPage } from "@/cms/content";
import { servicePaths } from "@/lib/service-paths";
import { SectionHeading } from "./section-heading";
import { ServiceLink } from "./service-link";
import { ServiceScene } from "./service-scenes";

export async function Services() {
  const services = (await getPage("page-home")).services;
  return (
    <section id="services" className="on-dark section bg-abyss text-white">
      <div className="shell">
        <SectionHeading dark icon={Layers} title={<>{services.title} <span className="sm:block">{services.titleSecondLine}</span></>}>
          {services.intro}
        </SectionHeading>
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {services.items.map((s, i) => (
            <li key={s.option} data-reveal="" style={{ "--i": i % 2 } as React.CSSProperties}>
              <div className="group relative h-full overflow-hidden rounded-lg bg-royal">
                <ServiceScene service={s.option} />
                <div className="bg-white p-5 text-navy sm:absolute sm:inset-x-3 sm:bottom-3 sm:rounded-md sm:px-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl font-bold tracking-[-0.02em] lg:text-2xl">{s.title}</h3>
                    <ServiceLink title={s.title} href={servicePaths[s.option]} />
                  </div>
                  <div className="service-more">
                    <div className="overflow-hidden">
                      <p className="pt-3 leading-relaxed text-slate">{s.summary}</p>
                      <p className="pt-2 text-sm font-semibold">{s.items.join(", ")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div data-reveal="" className="mt-14 text-center">
          <ButtonLink href="#enquiry">Discuss Your Project</ButtonLink>
        </div>
      </div>
    </section>
  );
}
