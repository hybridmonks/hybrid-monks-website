import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Centred heading with a line icon that draws itself when it scrolls into view. */
export function SectionHeading({
  icon: Icon,
  title,
  children,
  dark = false,
}: {
  icon: LucideIcon;
  title: ReactNode;
  children?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div data-reveal="" className="relative mx-auto max-w-4xl text-center">
      <Icon aria-hidden strokeWidth={1.1} className={`draw mx-auto mb-6 size-16 ${dark ? "text-white" : "text-electric"}`} />
      <h2 className="title">{title}</h2>
      {children && (
        <p className={`mx-auto mt-5 max-w-2xl text-lg text-balance leading-relaxed ${dark ? "text-mist" : "text-slate"}`}>{children}</p>
      )}
    </div>
  );
}
