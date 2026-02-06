import { cn } from "@/src/lib/cn";

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <article
      className={cn(
        "clay-card relative overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:rotate-[0.25deg] hover:shadow-[0_16px_0_rgba(10,10,10,0.95),0_28px_42px_rgba(11,16,32,0.24)]",
        className
      )}
    >
      {children}
    </article>
  );
}
