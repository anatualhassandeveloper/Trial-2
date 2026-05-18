import { cn } from "@/lib/utils";

function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "gold" | "outline" | "luxury";
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-sm px-2.5 py-0.5 text-xs font-medium transition-colors",
        variant === "default" && "bg-charcoal-100 text-charcoal-800",
        variant === "gold" && "bg-gold-100 text-gold-800",
        variant === "outline" && "border border-neutral-200 text-charcoal-700",
        variant === "luxury" && "bg-navy-900 text-gold-400",
        className
      )}
      {...props}
    />
  );
}

export { Badge };
