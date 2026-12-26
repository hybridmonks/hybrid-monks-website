import { PickLink } from "@/components/navigation/pick-link";
import { Plans } from "@/components/service/plans";
import { buttonClass } from "@/components/ui/button";
import { getPricing } from "@/cms/content";
import type { pricingContent } from "@/cms/pages/services";
import type { ServiceOption } from "@/lib/enquiry";

/** Pricing section for a service page. `label` is the menu entry, or the main service itself. */
export async function Pricing({ pricing, service, label = service, name = label, className = "" }: { pricing: ReturnType<typeof pricingContent>; service: ServiceOption; label?: string; name?: string; className?: string }) {
  const { set, billing } = await getPricing(pricing);
  if (set.plans.length === 0) return null;
  const priced = set.plans.some((p) => p.price !== undefined);
  return (
    <section id="pricing" className={`py-16 lg:py-20 ${className}`}>
      <div className="shell">
        <div data-reveal="" className="mx-auto max-w-3xl text-center">
          <h2 className="title">{name} pricing</h2>
          <p className="lead mt-5 text-balance">
            {set.per === "month"
              ? "Choose the monthly plan closest to your workload. What you charge your client is up to you."
              : "Find the closest match, then send the brief for a fixed quote. What you charge your client is up to you."}
          </p>
        </div>
        <Plans set={set} service={service} label={label} billing={billing} />
        <div className="on-dark mt-4 grid gap-7 rounded-lg bg-navy p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold tracking-[-0.025em]">What changes the price</h3>
            <ul className="mt-4 flex flex-col gap-x-8 gap-y-2 text-lg sm:flex-row sm:flex-wrap">
              {set.factors.map((f) => (
                <li key={f} className="flex items-baseline gap-3"><span aria-hidden className="size-2 shrink-0 -translate-y-0.5 rounded-full bg-sky" />{f}</li>
              ))}
            </ul>
            {set.note && <p className="mt-4 leading-relaxed text-mist">{set.note}</p>}
          </div>
          <PickLink href="#enquiry" service={service} topic={`${label}: custom quote`} className={`${buttonClass()} shrink-0`}>
            {priced ? "Get a Custom Quote" : "Get a Quote"}
          </PickLink>
        </div>
      </div>
    </section>
  );
}
