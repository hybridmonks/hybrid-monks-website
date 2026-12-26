import Image from "next/image";
import type { CaseStudy } from "@/cms/types";

export function CaseStudyImage({ study, className = "", sizes }: { study: CaseStudy; className?: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-linear-120 from-royal to-electric ${className}`}>
      {study.image ? (
        <Image src={study.image.src} alt={study.image.alt} fill sizes={sizes} className="object-cover" />
      ) : null}
    </div>
  );
}
