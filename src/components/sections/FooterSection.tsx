import Link from "next/link";

export function FooterSection() {
  return (
    <footer className="section-shell py-16">
      <div className="clay-card flex flex-col gap-4 bg-surface p-6 text-ink md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-accent text-xs font-bold uppercase tracking-[0.18em] text-accent1">Next Session</p>
          <h2 className="mt-2 font-heading text-2xl font-black">次回の旅、すぐ追加できる。</h2>
          <p className="mt-2 text-sm text-ink/75">
            <code className="rounded bg-white/80 px-1.5 py-0.5">src/data/trips.ts</code> と{" "}
            <code className="rounded bg-white/80 px-1.5 py-0.5">public/photos/{"{slug}"}</code> を更新すれば、年表と詳細ページに即反映。
          </p>
        </div>
        <Link
          href="/README.md"
          className="focus-ring inline-flex items-center justify-center rounded-full border-[3px] border-ink bg-accent2 px-5 py-2 text-sm font-bold shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-0.5"
        >
          追加方法を見る
        </Link>
      </div>
    </footer>
  );
}
