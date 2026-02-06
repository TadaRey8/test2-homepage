import Link from "next/link";
import { Reveal } from "@/src/components/common/Reveal";
import { Badge } from "@/src/components/ui/Badge";
import { Card } from "@/src/components/ui/Card";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import type { Trip } from "@/src/data/trips";
import { formatDateRange } from "@/src/lib/dates";

type TimelineSectionProps = {
  trips: Trip[];
};

export function TimelineSection({ trips }: TimelineSectionProps) {
  return (
    <section id="timeline" className="section-shell py-14 md:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Timeline"
          title="冬の旅を、レールで繋ぐ。"
          description="カードを流しながら、行き先・人数・移動手段を一気に確認。スマホでは横スクロール、PCでは一望できるレイアウトで設計。"
        />
      </Reveal>

      <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-3">
        {trips.map((trip, index) => (
          <Reveal key={trip.id} className="min-w-[78%] snap-center md:min-w-0" delayMs={(index % 4) * 55}>
            <Card>
              <Link href={`/trips/${trip.slug}`} className="focus-ring block space-y-4 rounded-md">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-xl font-black leading-tight text-ink">{trip.resortName}</h3>
                  <span className="rounded-md border-[3px] border-ink bg-accent1 px-2 py-1 font-accent text-[10px] font-bold uppercase tracking-[0.16em] text-surface">
                    {trip.dateStart.slice(0, 4)}
                  </span>
                </div>
                <p className="text-sm font-medium text-ink/78">{formatDateRange(trip.dateStart, trip.dateEnd)}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge tone="mint">{trip.members.length}人</Badge>
                  <Badge tone="light">{trip.transport}</Badge>
                  <Badge tone="purple">{trip.slug}</Badge>
                </div>
              </Link>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
