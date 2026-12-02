import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { Brand } from "@/lib/content";
import { BrandLogo } from "@/components/brand-logo";
import { getBrandGradient, getBrandPhoto } from "@/lib/visuals";

export function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link
      href={`/brands/${brand.slug}`}
      className="group flex h-full flex-col overflow-hidden border border-line bg-card transition duration-500 hover:-translate-y-1 hover:border-ink/25 hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <div
          className="editorial-image image-zoom absolute inset-0"
          style={{ backgroundColor: "#ded8cd", backgroundImage: `url(${getBrandPhoto(brand)})` }}
        />
        <div
          className="absolute inset-0 opacity-25 mix-blend-multiply"
          style={{ background: getBrandGradient(brand) }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          {brand.verified ? (
            <span className="inline-flex items-center gap-1.5 bg-white/95 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur">
              <BadgeCheck className="h-3.5 w-3.5 text-accent" />
              Проверен
            </span>
          ) : (
            <span className="bg-white/85 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-mute backdrop-blur">
              На проверке
            </span>
          )}
        </div>
        <span className="absolute bottom-4 left-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
          {brand.city}
        </span>
        <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          <BrandLogo name={brand.name} slug={brand.slug} size="sm" />
          <div className="min-w-0">
            <h3 className="truncate font-display text-xl font-semibold leading-tight tracking-tight text-ink">
              {brand.name}
            </h3>
            <p className="mt-1 line-clamp-1 text-xs font-medium text-mute">{brand.tagline}</p>
          </div>
        </div>
        <p className="mt-4 line-clamp-2 text-sm leading-6 text-mute">{brand.summary}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
            {brand.accents[0]}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-fog">
            {brand.status}
          </span>
        </div>
      </div>
    </Link>
  );
}
