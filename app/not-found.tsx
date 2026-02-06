import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-shell relative z-20 flex min-h-[70vh] items-center justify-center py-20">
      <section className="clay-card max-w-xl p-8 text-center text-ink">
        <p className="font-accent text-xs font-bold uppercase tracking-[0.18em] text-accent1">404</p>
        <h1 className="mt-2 font-heading text-4xl font-black">Trip Not Found</h1>
        <p className="mt-3 text-sm text-ink/78">
          指定された旅データが見つかりませんでした。slug を確認するか、トップページからもう一度選択してください。
        </p>
        <Link
          href="/"
          className="focus-ring mt-6 inline-flex rounded-full border-[3px] border-ink bg-accent2 px-5 py-2 text-sm font-bold shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-0.5"
        >
          トップへ戻る
        </Link>
      </section>
    </main>
  );
}
