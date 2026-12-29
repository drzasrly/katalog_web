import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] mb-5",
          dark
            ? "bg-white/[0.07] text-teal-mint border border-white/15"
            : "bg-white text-teal-700 border border-line-light shadow-soft"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-coral" />
        {eyebrow}
      </div>
      <h2
        className={cn(
          "text-section-fluid font-extrabold tracking-tight",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed",
            dark ? "text-slate-300" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
