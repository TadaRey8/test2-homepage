import { cn } from "@/src/lib/cn";

type StickerLabelProps = {
  children: React.ReactNode;
  className?: string;
};

export function StickerLabel({ children, className }: StickerLabelProps) {
  return (
    <span
      className={cn(
        "neo-label inline-flex -rotate-2 items-center bg-accent1 px-4 py-2 font-accent text-xs font-bold uppercase tracking-[0.14em] text-surface shadow-[4px_4px_0_var(--color-ink)] transition-transform duration-200 hover:rotate-0 hover:animate-badgePop",
        className
      )}
    >
      {children}
    </span>
  );
}
