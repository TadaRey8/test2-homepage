import { FooterSection } from "@/src/components/sections/FooterSection";
import { GallerySection } from "@/src/components/sections/GallerySection";
import { HeroSection } from "@/src/components/sections/HeroSection";
import { HighlightsSection } from "@/src/components/sections/HighlightsSection";
import { TimelineSection } from "@/src/components/sections/TimelineSection";
import { trips } from "@/src/data/trips";
import { resolveLocalPhotos } from "@/src/lib/photo-resolver";

export default async function HomePage() {
  const latestTrip = trips[0];

  const localResolved = await Promise.all(
    trips.map(async (trip) => {
      const local = await resolveLocalPhotos(trip.slug);
      return {
        trip,
        local
      };
    })
  );

  const localItems = localResolved
    .flatMap(({ trip, local }) => {
      const cover = local.cover
        ? [
            {
              src: local.cover,
              alt: `${trip.resortName} のカバー写真`,
              href: `/trips/${trip.slug}`,
              badge: trip.resortName
            }
          ]
        : [];

      const gallery = local.gallery.map((src, index) => ({
        src,
        alt: `${trip.resortName} の思い出写真 ${index + 1}`,
        href: `/trips/${trip.slug}`,
        badge: trip.resortName
      }));

      return [...cover, ...gallery];
    })
    .slice(0, 10);

  const stockQueries = trips.slice(0, 6).map((trip) => trip.stockQuery);

  return (
    <main className="relative z-20">
      <HeroSection latestTrip={latestTrip} />
      <TimelineSection trips={trips} />
      <HighlightsSection trips={trips} />
      <GallerySection localItems={localItems} stockQueries={stockQueries} />
      <FooterSection />
    </main>
  );
}
