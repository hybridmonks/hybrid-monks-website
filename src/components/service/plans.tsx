"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { PickLink } from "@/components/navigation/pick-link";
import { buttonClass } from "@/components/ui/button";
import type { PriceSet } from "@/data/pricing/types";
import type { ServiceOption } from "@/lib/enquiry";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

type Props = { set: PriceSet; service: ServiceOption; label: string; billing: { label: string; discount: number }[] };

export function Plans({ set, service, label, billing: periods }: Props) {
  const [billing, setBilling] = useState(periods[0]);
  const monthly = set.per === "month";
  const priced = set.plans.some((p) => p.price !== undefined);
  return (
    <>
      {monthly && priced && (
        <div role="group" aria-label="Billing period" className="mx-auto mt-8 flex w-fit rounded-md bg-surface p-1">
          {periods.map((b) => {
            const active = b.label === billing.label;
            return (
              <button
                key={b.label}
                type="button"
                aria-pressed={active}
                onClick={() => setBilling(b)}
                className={`min-h-11 rounded px-2.5 text-[0.9375rem] font-semibold transition-colors sm:px-5 ${active ? "bg-navy text-white" : "hover:text-electric"}`}
              >
                {b.label}
                {b.discount > 0 && <span className={`ml-1.5 text-sm ${active ? "text-sky" : "text-electric"}`}>-{b.discount}%</span>}
              </button>
            );
          })}
        </div>
      )}

      <ul className={`mt-10 grid gap-4 ${set.plans.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {set.plans.map((p, i) => {
          const featured = i === 1;
          const topic = priced && monthly ? `${label}: ${p.name} plan, billed ${billing.label.toLowerCase()}` : `${label}: ${p.name}`;
          return (
            <li
              key={p.name}
              className={`flex flex-col rounded-lg p-6 sm:p-7 ${featured ? "on-dark bg-linear-160 from-royal to-abyss text-white shadow-lift" : "border border-line bg-white"}`}
            >
              <h3 className="text-2xl font-bold tracking-[-0.025em]">{p.name}</h3>
              <p className={`mt-1.5 leading-snug lg:min-h-11 ${featured ? "text-mist" : "text-slate"}`}>{p.fit}</p>
              {p.price === undefined ? (
                <p className="mt-5 text-2xl font-bold tracking-[-0.03em]">Price on request</p>
              ) : (
                <p className="mt-5 text-[2.5rem] leading-none font-bold tracking-[-0.045em] tabular-nums">
                  {!monthly && <span className={`mb-1.5 block text-base font-medium tracking-normal ${featured ? "text-mist" : "text-slate"}`}>From</span>}
                  {money.format(Math.round(p.price * (monthly ? 1 - billing.discount / 100 : 1)))}
                  {monthly && <span className={`text-base font-medium tracking-normal ${featured ? "text-mist" : "text-slate"}`}> / month</span>}
                </p>
              )}
              <PickLink
                href="#enquiry"
                service={service}
                topic={topic}
                className={featured ? `${buttonClass()} mt-6 w-full` : "mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md border border-navy/25 font-semibold transition-colors hover:border-electric hover:bg-electric hover:text-white"}
              >
                {priced ? `Choose ${p.name}` : <>Ask for a price<span className="sr-only">: {p.name}</span></>}
              </PickLink>
              <ul className={`mt-6 space-y-3 border-t pt-5 ${featured ? "border-white/20" : "border-line"}`}>
                {[p.amount, ...p.includes].filter(Boolean).map((text, n) => (
                  <li key={text} className={`flex gap-3 leading-snug ${n === 0 && p.amount ? "font-bold" : ""}`}>
                    <Check aria-hidden className={`size-5 shrink-0 ${featured ? "text-sky" : "text-electric"}`} />
                    {text}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </>
  );
}
