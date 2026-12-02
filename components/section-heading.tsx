import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  dark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div className="max-w-4xl">
        <p
          className={cn(
            "mb-5 inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.28em]",
            dark ? "text-white/55" : "text-mute",
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {eyebrow}
        </p>
        <h2
          className={cn(
            "display-tight font-display text-5xl font-semibold lowercase sm:text-6xl lg:text-[5.6rem]",
            dark ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "mt-6 max-w-2xl text-base leading-7 sm:text-lg",
              dark ? "text-white/60" : "text-mute",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
