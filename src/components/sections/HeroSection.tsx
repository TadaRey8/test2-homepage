import { ButtonLink } from "@/src/components/ui/Button";
import { StickerLabel } from "@/src/components/ui/StickerLabel";
import type { Trip } from "@/src/data/trips";
import { formatDateRange } from "@/src/lib/dates";

type HeroSectionProps = {
  latestTrip: Trip;
};

export function HeroSection({ latestTrip }: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-24 md:pb-24 md:pt-28">
      <div className="absolute inset-0 -z-20 bg-[var(--gradient-cold)]" />
      <div className="noise-overlay -z-10" />
      <div className="absolute inset-x-0 top-16 -z-10 h-[380px] bg-[radial-gradient(circle_at_top,rgba(62,240,200,0.35),transparent_55%)]" />

      <div className="section-shell grid gap-10 md:grid-cols-[1.12fr_0.88fr] md:items-center">
        <div className="space-y-6">
          <StickerLabel>Snowboard Archive</StickerLabel>
          <h1 className="font-heading text-[clamp(2rem,6vw,4.3rem)] font-black leading-[1.03] text-surface">
            思い出を、
            <br />
            雪と立体で刻む。
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-surface/92 md:text-base">
            友達と走った冬の旅を、プロダクトLPの熱量で再編集。冷気、速度、余白、そしてあの日のノリを、毎年更新できる形で残す。
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#timeline" variant="primary">
              年表を見る
            </ButtonLink>
            <ButtonLink href={`/trips/${latestTrip.slug}`} variant="secondary">
              最新の旅を見る
            </ButtonLink>
          </div>
        </div>

        <div className="clay-card relative p-5 md:p-7">
          <div className="absolute -right-3 -top-3 rounded-full border-[3px] border-ink bg-accent3 px-4 py-1 text-xs font-bold text-surface shadow-[3px_3px_0_var(--color-ink)]">
            NEW DROP
          </div>
          <p className="font-accent text-xs font-bold uppercase tracking-[0.18em] text-accent1">Latest Trip</p>
          <h2 className="mt-2 font-heading text-3xl font-black leading-tight text-ink">{latestTrip.resortName}</h2>
          <p className="mt-2 text-sm text-ink/75">{formatDateRange(latestTrip.dateStart, latestTrip.dateEnd)}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-ink">
            <span className="neo-label bg-accent2 px-3 py-1">{latestTrip.members.length} 人</span>
            <span className="neo-label bg-surface px-3 py-1">{latestTrip.transport}</span>
          </div>
          <p className="mt-5 rounded-xl border-[3px] border-ink bg-white/75 p-3 text-sm text-ink">
            {latestTrip.memories[0] ?? "この旅の思い出を次に追加しよう。"}
          </p>
        </div>
      </div>
    </section>
  );
}
