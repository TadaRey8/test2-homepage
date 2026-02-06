"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Reveal } from "@/src/components/common/Reveal";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { fetchStockPhotos, type StockPhoto } from "@/src/lib/stock";

type LocalGalleryItem = {
  src: string;
  alt: string;
  href: string;
  badge: string;
};

type GallerySectionProps = {
  localItems: LocalGalleryItem[];
  stockQueries: string[];
};

type DisplayPhoto =
  | {
      kind: "local";
      key: string;
      src: string;
      alt: string;
      href: string;
      creditLabel: string;
      creditHref?: string;
    }
  | {
      kind: "stock";
      key: string;
      src: string;
      alt: string;
      href: string;
      creditLabel: string;
      creditHref: string;
    };

function toStockDisplay(photo: StockPhoto): DisplayPhoto {
  const photographer = photo.photographer || "Unknown";
  return {
    kind: "stock",
    key: `stock-${photo.id}`,
    src: photo.srcLarge,
    alt: photo.alt || "スノーボード旅のストック写真",
    href: photo.pexelsUrl,
    creditLabel: `Photo by ${photographer} / Pexels`,
    creditHref: photo.photographerUrl || photo.pexelsUrl
  };
}

export function GallerySection({ localItems, stockQueries }: GallerySectionProps) {
  const [stockItems, setStockItems] = useState<DisplayPhoto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function loadStock() {
      setLoading(true);
      const selectedQueries = stockQueries.slice(0, 3);
      const settled = await Promise.all(selectedQueries.map((query) => fetchStockPhotos(query, 8)));
      const merged = settled.flat().slice(0, 12);
      const next = merged.map(toStockDisplay);

      if (alive) {
        setStockItems(next);
        setLoading(false);
      }
    }

    void loadStock();

    return () => {
      alive = false;
    };
  }, [stockQueries]);

  const localDisplayItems = useMemo<DisplayPhoto[]>(() => {
    return localItems.map((item, index) => ({
      kind: "local",
      key: `local-${index}-${item.src}`,
      src: item.src,
      alt: item.alt,
      href: item.href,
      creditLabel: `${item.badge} / Local Photo`
    }));
  }, [localItems]);

  const displayItems = useMemo(() => {
    const merged = [...localDisplayItems, ...stockItems];
    return merged.slice(0, 12);
  }, [localDisplayItems, stockItems]);

  return (
    <section id="gallery" className="section-shell py-14 md:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Gallery"
          title="写真で、あの空気を再生する。"
          description="ローカル写真を最優先で表示し、不足分はPexelsで補完。後から写真を置くだけで見た目を差し替えできる。"
        />
      </Reveal>

      {displayItems.length === 0 && !loading ? (
        <div className="clay-card p-6 text-ink">
          <p className="text-sm font-medium">
            表示できる写真がまだありません。
            <code className="mx-1 rounded bg-white/80 px-1.5 py-0.5">public/photos/{"{slug}"}/</code>
            に写真を配置してください。
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayItems.map((photo, index) => (
            <Reveal key={photo.key} delayMs={(index % 6) * 40}>
              <article className="clay-card overflow-hidden p-2 text-ink transition duration-300 hover:-translate-y-1">
                <div className="relative h-44 overflow-hidden rounded-lg border-[3px] border-ink">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 25vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="mt-3 space-y-2 px-1 pb-1">
                  <p className="line-clamp-2 text-xs leading-relaxed">{photo.alt}</p>
                  {photo.kind === "local" ? (
                    <p className="text-[11px] font-bold text-ink/70">{photo.creditLabel}</p>
                  ) : (
                    <a
                      className="focus-ring inline-flex text-[11px] font-bold text-accent1 underline-offset-4 hover:underline"
                      href={photo.creditHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {photo.creditLabel}
                    </a>
                  )}
                  {photo.kind === "stock" ? (
                    <a
                      href={photo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex text-[11px] font-bold text-ink underline decoration-2 underline-offset-4"
                    >
                      提供元を見る
                    </a>
                  ) : (
                    <Link
                      href={photo.href}
                      className="focus-ring inline-flex text-[11px] font-bold text-ink underline decoration-2 underline-offset-4"
                    >
                      旅ページへ
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
