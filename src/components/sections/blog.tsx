import { Newspaper } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { DartField } from "@/components/motion/dart-field";
import { buttonClass } from "@/components/ui/button";
import { posts } from "@/data/posts";
import { PostCard } from "./post-card";
import { SectionHeading } from "./section-heading";

export function Blog() {
  const [first, ...rest] = posts;
  return (
    <section id="blog" className="on-dark section relative isolate overflow-hidden bg-abyss text-white">
      <DartField strength={0.7} className="-z-10" />
      <div className="shell">
        <SectionHeading dark icon={Newspaper} title="White-label and delivery guides for agencies">
          Practical guides on delivery, briefs, launches and choosing the right platform.
        </SectionHeading>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <div data-reveal=""><PostCard post={first} layout="feature" /></div>
          <div className="grid gap-5">
            {rest.slice(0, 3).map((p, i) => (
              <div key={p.slug} data-reveal="" style={{ "--i": i + 1 } as CSSProperties}><PostCard post={p} layout="row" /></div>
            ))}
          </div>
        </div>
        <div data-reveal="" className="mt-12 text-center">
          <Link href="/blog/" className={buttonClass("secondary")}>View All Articles</Link>
        </div>
      </div>
    </section>
  );
}
