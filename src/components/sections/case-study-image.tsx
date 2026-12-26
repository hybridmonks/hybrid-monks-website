import Image from "next/image";
import type { CaseStudy } from "@/data/case-studies";

export function CaseStudyImage({ study, className = "", sizes }: { study: CaseStudy; className?: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-linear-120 from-royal to-electric ${className}`}>
      {study.image ? (
        <Image src={`/images/projects/${study.image}`} alt={study.imageAlt ?? ""} fill sizes={sizes} className="object-cover" />
      ) : study.demo && (
        <span aria-hidden className="absolute inset-0 grid place-items-center p-6 text-center text-xl font-semibold text-white">Project image</span>
      )}
    </div>
  );
}
