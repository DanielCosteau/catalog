const palette = [
  { bg: "#f6e6f2", fg: "#a50074" },
  { bg: "#efeae1", fg: "#121212" },
  { bg: "#fde7df", fg: "#e63811" },
  { bg: "#fff1d8", fg: "#8a5200" },
  { bg: "#e8e4f8", fg: "#4b3a8c" },
  { bg: "#121212", fg: "#ffffff" },
  { bg: "#f3d9ee", fg: "#a50074" },
  { bg: "#e3efe7", fg: "#1d6b48" },
];

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function BrandLogo({
  name,
  slug,
  size = "md",
}: {
  name: string;
  slug?: string;
  size?: "sm" | "md" | "lg";
}) {
  const colors = palette[hashString(slug ?? name) % palette.length];
  const initials = name
    .trim()
    .split(/[\s\-*]+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  const dims = {
    sm: "h-10 w-10 text-sm",
    md: "h-14 w-14 text-lg",
    lg: "h-24 w-24 text-3xl",
  }[size];

  return (
    <span
      className={`${dims} inline-flex shrink-0 items-center justify-center border border-line font-display font-semibold uppercase leading-none tracking-tight`}
      style={{ background: colors.bg, color: colors.fg }}
      aria-hidden
    >
      {initials || name.slice(0, 2).toUpperCase()}
    </span>
  );
}
