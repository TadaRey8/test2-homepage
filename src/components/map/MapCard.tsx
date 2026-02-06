"use client";

import dynamic from "next/dynamic";

type MapCardProps = {
  lat: number;
  lng: number;
  resortName: string;
};

const LazyMapCard = dynamic(() => import("@/src/components/map/MapCardView").then((mod) => mod.MapCardView), {
  ssr: false,
  loading: () => <div className="clay-card h-[360px] animate-pulse p-4 text-ink">地図を読み込み中...</div>
});

export function MapCard(props: MapCardProps) {
  return <LazyMapCard {...props} />;
}
