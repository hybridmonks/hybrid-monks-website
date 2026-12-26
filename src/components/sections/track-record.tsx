import { CountUp } from "@/components/motion/count-up";
import { Icon } from "@/components/ui/icon";
import { getSettings } from "@/cms/content";

export async function TrackRecord() {
  const { stats } = await getSettings();
  if (!stats?.length) return null;
  return (
    <section
      aria-label="Hybrid Monks in numbers"
      className="bg-[linear-gradient(100deg,var(--color-abyss),var(--color-royal)_50%,var(--color-abyss))] py-6 text-white"
    >
      <dl className="shell grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-white/20">
        {stats.map((t) => {
          return (
            <div key={t.label} className="flex items-center gap-3 lg:justify-center lg:gap-4">
              <Icon name={t.icon} strokeWidth={1.5} className="size-7 shrink-0 text-sky lg:size-9" />
              <div className="flex flex-col-reverse">
                <dt className="mt-1 text-sm font-medium text-white/85">{t.label}</dt>
                <dd className="text-3xl leading-none font-bold tracking-[-0.04em] tabular-nums lg:text-4xl">
                  <CountUp value={t.value} />
                  <span className="text-sky">{t.suffix}</span>
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
