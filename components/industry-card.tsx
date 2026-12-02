import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Industry } from "@/lib/content";
import { getBrandCountByIndustry } from "@/lib/content";
import { pluralRu } from "@/lib/utils";
import { getIndustryAltPhoto, getIndustryPhoto } from "@/lib/visuals";

export function IndustryCard({ industry, index = 0 }: { industry: Industry; index?: number }) {
  const count = getBrandCountByIndustry(industry.slug);

  return (
    <Link href={`/industries/${industry.slug}`} className="group block">
      <div className="flex items-baseline justify-between gap-4 border-t border-ink/20 pt-4">
        <h3 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {industry.title}
        </h3>
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-mute">
          {String(count).padStart(2, "0")}{" "}
          {pluralRu(count, "бренд", "бренда", "брендов")}
        </span>
      </div>

      <div className="relative mt-4 aspect-[4/5] overflow-hidden bg-cream">
        <div
          className="editorial-image image-zoom absolute inset-0 transition-opacity duration-500 group-hover:opacity-0"
          style={{ backgroundImage: `url(${getIndustryPhoto(industry, index)})` }}
        />
        <div
          className="editorial-image absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ backgroundImage: `url(${getIndustryAltPhoto(industry, index)})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
        <div
          className="absolute inset-x-0 bottom-0 p-5"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55), transparent)" }}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
            {industry.strapline}
          </p>
          <div className="mt-2 flex items-center justify-between gap-4">
            <p className="text-sm font-medium leading-5 text-white/90">{industry.spotlight}</p>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink transition duration-300 group-hover:bg-accent group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
