"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { fetchStockPhotos, type StockPhoto } from "@/src/lib/stock";

type TripPhotoSlotsProps = {
  slug: string;
  resortName: string;
  stockQuery: string;
  localCover: string | null;
  localGallery: string[];
};

type DisplayPhoto = {
  key: string;
  src: string;
  alt: string;
  isLocal: boolean;
  creditLabel: string;
  creditHref?: string;
};

function stockToDisplay(photo: StockPhoto): DisplayPhoto {
  return {
    key: `stock-${photo.id}`,
    src: photo.srcLarge,
    alt: photo.alt || "スノーボード旅のストック写真",
    isLocal: false,
    creditLabel: `Photo by ${photo.photographer} / Pexels`,
    creditHref: photo.photographerUrl || photo.pexelsUrl
  };
}

export function TripPhotoSlots({ slug, resortName, stockQuery, localCover, localGallery }: TripPhotoSlotsProps) {
  const [stockItems, setStockItems] = useState<DisplayPhoto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function load() {
      setLoading(true);
      const photos = await fetchStockPhotos(stockQuery, 10);
      if (alive) {
        setStockItems(photos.map(stockToDisplay));
        setLoading(false);
      }
    }

    void load();

    return () => {
      alive = false;
    };
  }, [stockQuery]);

  const localItems = useMemo<DisplayPhoto[]>(() => {
    const cover: DisplayPhoto[] = localCover
      ? [
          {
            key: `local-cover-${slug}`,
            src: localCover,
            alt: `${resortName}のカバー写真`,
            isLocal: true,
            creditLabel: "Local Photo",
            creditHref: undefined
          }
        ]
      : [];

    const gallery: DisplayPhoto[] = localGallery.map((src, index) => ({
      key: `local-${slug}-${index}`,
      src,
      alt: `${resortName}の思い出写真 ${index + 1}`,
      isLocal: true,
      creditLabel: "Local Photo",
      creditHref: undefined
    }));

    return [...cover, ...gallery];
  }, [localCover, localGallery, resortName, slug]);

  const photos = useMemo(() => {
    return [...localItems, ...stockItems].slice(0, 9);
  }, [localItems, stockItems]);

  return (
    <section className="space-y-6">
      <div className="clay-card p-6 text-ink">
        <h3 className="font-heading text-xl font-black">Photo Slots</h3>
        <p className="mt-2 text-sm text-ink/75">
          ローカル写真があれば優先表示。無い枠はストック写真を補完します。配置先は
          <code className="rounded bg-white/70 px-1.5 py-0.5">public/photos/{slug}/</code>
          。
        </p>
        <ul className="mt-3 grid gap-2 text-xs font-semibold">
          <li className="rounded border-[2px] border-ink bg-surface px-3 py-2">cover.jpg</li>
          <li className="rounded border-[2px] border-ink bg-surface px-3 py-2">01.jpg</li>
          <li className="rounded border-[2px] border-ink bg-surface px-3 py-2">02.jpg</li>
          <li className="rounded border-[2px] border-ink bg-surface px-3 py-2">03.jpg</li>
        </ul>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <article key={photo.key} className="clay-card overflow-hidden p-2 text-ink">
            <div className="relative h-48 overflow-hidden rounded-lg border-[3px] border-ink">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="mt-2 px-1 pb-1 text-xs">
              <p className="line-clamp-2 font-medium">{photo.alt}</p>
              {photo.isLocal ? (
                <p className="mt-1 font-bold text-ink/70">{photo.creditLabel}</p>
              ) : (
                <a
                  href={photo.creditHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-1 inline-flex font-bold text-accent1 underline-offset-4 hover:underline"
                >
                  {photo.creditLabel}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {!loading && photos.length === 0 ? (
        <div className="clay-card p-4 text-sm text-ink">写真が見つかりませんでした。ローカル写真を配置するか、API設定を確認してください。</div>
      ) : null}
    </section>
  );
}
