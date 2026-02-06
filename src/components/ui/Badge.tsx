import { cn } from "@/src/lib/cn";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "mint" | "purple" | "pink" | "light";
  className?: string;
};

const toneClasses = {
  mint: "bg-accent2 text-ink",
  purple: "bg-accent1 text-surface",
  pink: "bg-accent3 text-surface",
  light: "bg-surface text-ink"
};

export function Badge({ children, tone = "light", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "neo-label inline-flex items-center gap-1 px-3 py-1 text-xs font-bold leading-none transition-transform duration-200 hover:scale-[1.03]",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
