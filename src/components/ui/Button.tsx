import Link from "next/link";
import { cn } from "@/src/lib/cn";

type BaseProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
};

type ButtonLinkProps = BaseProps & {
  href: string;
};

const baseClasses =
  "focus-ring inline-flex items-center justify-center rounded-full border-[3px] border-ink px-5 py-2.5 text-sm font-bold tracking-wide transition-transform duration-200 active:translate-y-[3px]";

const variants = {
  primary:
    "bg-accent2 text-ink shadow-[0_6px_0_var(--color-ink)] hover:-translate-y-0.5 hover:shadow-[0_8px_0_var(--color-ink)]",
  secondary:
    "bg-surface text-ink shadow-[0_6px_0_var(--color-ink)] hover:-translate-y-0.5 hover:shadow-[0_8px_0_var(--color-ink)]"
};

export function ButtonLink({ href, children, className, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(baseClasses, variants[variant], className)}>
      {children}
    </Link>
  );
}
