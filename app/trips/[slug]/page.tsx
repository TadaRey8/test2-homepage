import { notFound } from "next/navigation";
import { Reveal } from "@/src/components/common/Reveal";
import { TripPhotoSlots } from "@/src/components/sections/TripPhotoSlots";
import { MapCard } from "@/src/components/map/MapCard";
import { Badge } from "@/src/components/ui/Badge";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { getTripBySlug, trips } from "@/src/data/trips";
import { formatDateRange } from "@/src/lib/dates";
import { resolveLocalPhotos } from "@/src/lib/photo-resolver";

type TripPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return trips.map((trip) => ({ slug: trip.slug }));
}

export default async function TripDetailPage({ params }: TripPageProps) {
  const { slug } = await params;
  const trip = getTripBySlug(slug);

  if (!trip) {
    notFound();
  }

  const local = await resolveLocalPhotos(trip.slug);

  return (
    <main className="relative z-20 pb-16 pt-24 md:pb-24">
      <section className="section-shell mb-10 space-y-5">
        <Badge tone="purple">Trip Detail</Badge>
        <h1 className="font-heading text-[clamp(2rem,5vw,4rem)] font-black leading-tight">{trip.resortName}</h1>
        <p className="text-sm text-surface/85 md:text-base">{formatDateRange(trip.dateStart, trip.dateEnd)}</p>
        <div className="flex flex-wrap gap-2">
          <Badge tone="mint">{trip.members.length} 人</Badge>
          <Badge tone="light">{trip.transport}</Badge>
          <Badge tone="pink">{trip.slug}</Badge>
        </div>
      </section>

      <section className="section-shell space-y-14">
        <Reveal>
          <section className="space-y-4">
            <SectionHeading
              eyebrow="Memories"
              title="その日の記憶"
              description="太字ラベルで要点だけを残し、あとで見返して一瞬で空気を思い出せる設計。"
            />
            <div className="grid gap-3 md:grid-cols-2">
              {(trip.memories.length > 0
                ? trip.memories
                : ["まだメモリー未記入。次回追記しよう。", "小さな出来事でも1行残せば、後で価値になる。"]
              ).map((memory, index) => (
                <article key={`${memory}-${index}`} className="clay-card p-4 text-ink">
                  <p className="neo-label inline-flex bg-accent2 px-3 py-1 text-xs font-bold">MEMORY {index + 1}</p>
                  <p className="mt-3 font-heading text-xl font-black">{memory}</p>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="space-y-4">
            <SectionHeading
              eyebrow="Members"
              title="参加メンバー"
              description="ステッカー感のあるバッジで、編成をひと目で確認。"
            />
            <div className="clay-card flex flex-wrap gap-2 p-4 text-ink">
              {trip.members.map((member) => (
                <span
                  key={member}
                  className="neo-label bg-surface px-3 py-2 font-accent text-xs font-bold uppercase tracking-[0.14em] shadow-[3px_3px_0_var(--color-ink)]"
                >
                  {member}
                </span>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="space-y-4">
            <SectionHeading
              eyebrow="Transport"
              title="移動手段"
              description="旅の手触りを決める重要要素。"
            />
            <article className="clay-card flex items-center gap-3 p-5 text-ink">
              <span className="rounded-full border-[3px] border-ink bg-accent3 px-3 py-1 font-accent text-xs font-bold uppercase tracking-[0.16em] text-surface">
                Move
              </span>
              <p className="font-heading text-2xl font-black">{trip.transport}</p>
            </article>
          </section>
        </Reveal>

        <Reveal>
          <section className="space-y-4">
            <SectionHeading
              eyebrow="Map"
              title="地図で現在地を固定"
              description="OpenStreetMapベース。APIキー無しで利用可能。"
            />
            <MapCard lat={trip.location.lat} lng={trip.location.lng} resortName={trip.resortName} />
          </section>
        </Reveal>

        <Reveal>
          <TripPhotoSlots
            slug={trip.slug}
            resortName={trip.resortName}
            stockQuery={trip.stockQuery}
            localCover={local.cover}
            localGallery={local.gallery}
          />
        </Reveal>
      </section>
    </main>
  );
}
