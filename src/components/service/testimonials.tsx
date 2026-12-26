import { Quote } from "lucide-react";
import { DartField } from "@/components/motion/dart-field";
import { getTestimonials } from "@/cms/content";

export async function Testimonials() {
  const testimonials = await getTestimonials();
  if (testimonials.length === 0) return null;
  return (
    <section aria-labelledby="testimonials" className="on-dark relative isolate overflow-hidden bg-electric py-16 text-white lg:py-20">
      <DartField className="-z-10" />
      <div className="shell">
        <h2 id="testimonials" data-reveal="" className="title text-center">What agencies say about working with us</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={i} data-reveal="" style={{ "--i": i } as React.CSSProperties}>
              <figure className="flex h-full flex-col rounded-lg bg-white p-7 text-navy">
                <Quote aria-hidden className="size-8 fill-electric text-electric" strokeWidth={0} />
                <blockquote className="mt-5 text-lg leading-relaxed font-medium">{t.quote}</blockquote>
                <figcaption className="mt-auto pt-7">
                  <span className="block font-bold">{t.name}</span>
                  <span className="text-slate">{t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
