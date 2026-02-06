import { Reveal } from "@/src/components/common/Reveal";
import { Card } from "@/src/components/ui/Card";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import type { Trip } from "@/src/data/trips";

type HighlightsSectionProps = {
  trips: Trip[];
};

export function HighlightsSection({ trips }: HighlightsSectionProps) {
  const memoryCount = trips.reduce((acc, trip) => acc + trip.memories.length, 0);
  const fullMemberTrip = trips.find((trip) => trip.members.length >= 7);
  const duoTrip = trips.find((trip) => trip.members.length <= 2);

  const cards = [
    {
      label: "FIRST DRIVE",
      title: "免許取り立て初スノボー",
      description: "2022シーズンの舞子で、運転デビューと雪山デビューが同時発生。",
      accentClass: "bg-accent2"
    },
    {
      label: "FULL CREW",
      title: fullMemberTrip ? fullMemberTrip.resortName : "フルメンツ集合",
      description: fullMemberTrip
        ? `${fullMemberTrip.members.length}人でのフルメンツ回。グループ名が生まれた回として記録。`
        : "大人数で行った旅の熱量を、次回さらに更新する。",
      accentClass: "bg-accent1 text-surface"
    },
    {
      label: "MEMORY DEPTH",
      title: `記録済みメモリー ${memoryCount}件`,
      description: duoTrip
        ? `最小は ${duoTrip.members.length}人旅。小編成でも濃い思い出を残せる構成。`
        : "少人数回から大人数回まで、粒度を揃えて蓄積。",
      accentClass: "bg-accent3 text-surface"
    }
  ];

  return (
    <section className="section-shell py-14 md:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Highlights"
          title="思い出を、商品特徴みたいに魅せる。"
          description="出来事の熱量を太字ラベルで可視化。感情をログとして蓄積しながら、次回の旅の期待値まで上げる。"
        />
      </Reveal>

      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((item, index) => (
          <Reveal key={item.label} delayMs={index * 70}>
            <Card className="h-full">
              <span className={`neo-label inline-flex px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${item.accentClass}`}>
                {item.label}
              </span>
              <h3 className="mt-4 font-heading text-2xl font-black text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/78">{item.description}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
