import { cn } from "@/src/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <header className={cn("mb-6 space-y-3 md:mb-10", className)}>
      {eyebrow ? (
        <p className="font-accent text-xs font-bold uppercase tracking-[0.2em] text-accent2/95">{eyebrow}</p>
      ) : null}
      <h2 className="font-heading text-3xl font-black leading-tight text-surface md:text-5xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm text-surface/88 md:text-base">{description}</p> : null}
    </header>
  );
}
