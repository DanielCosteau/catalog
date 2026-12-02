import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EditorialPhoto({
  src,
  alt,
  className,
  imageClassName,
  overlay = "dark",
  children,
  label,
  caption,
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  overlay?: "dark" | "soft" | "none";
  children?: ReactNode;
  label?: string;
  caption?: string;
}) {
  const overlayClass = {
    dark: "bg-gradient-to-t from-black/70 via-black/15 to-black/5",
    soft: "bg-gradient-to-t from-black/35 via-transparent to-transparent",
    none: "",
  }[overlay];

  return (
    <div className={cn("grain relative overflow-hidden bg-cream", className)}>
      <div
        className={cn(
          "editorial-image image-zoom absolute inset-0",
          imageClassName,
        )}
        style={{ backgroundImage: `url(${src})` }}
        role="img"
        aria-label={alt}
      />
      {overlay !== "none" ? <div className={cn("absolute inset-0", overlayClass)} /> : null}
      {label ? (
        <span className="absolute left-5 top-5 z-10 border border-white/30 bg-black/25 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-white backdrop-blur-sm">
          {label}
        </span>
      ) : null}
      {caption ? (
        <p className="absolute bottom-5 left-5 right-5 z-10 text-sm font-medium leading-5 text-white/85">
          {caption}
        </p>
      ) : null}
      {children}
    </div>
  );
}
