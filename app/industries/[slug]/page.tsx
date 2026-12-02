import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BrandCard } from "@/components/brand-card";
import { EditorialPhoto } from "@/components/editorial-photo";
import { getBrandsByIndustry, getIndustries, getIndustryBySlug } from "@/lib/content";
import { pluralRu } from "@/lib/utils";
import { getIndustryPhoto } from "@/lib/visuals";

export function generateStaticParams() {
  return getIndustries().map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return {};
  }

  return {
    title: industry.h1,
    description: industry.summary,
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const brands = getBrandsByIndustry(industry.slug);

  return (
    <div className="mx-auto max-w-shell px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <Link
        href="/#industries"
        className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mute transition hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Все индустрии
      </Link>

      <section className="mt-10 grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="mb-6 inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-mute">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            индустрия / {String(brands.length).padStart(2, "0")} брендов
          </p>
          <h1 className="display-tight max-w-4xl font-display text-5xl font-semibold lowercase text-ink sm:text-6xl lg:text-[7rem]">
            {industry.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-mute">{industry.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="bg-ink px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
              {brands.length} {pluralRu(brands.length, "бренд", "бренда", "брендов")}
            </span>
            <span className="border border-line px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">
              {industry.strapline}
            </span>
          </div>
        </div>

        <EditorialPhoto
          src={getIndustryPhoto(industry, 0)}
          alt={industry.h1}
          className="aspect-[4/3] lg:aspect-[5/4]"
          overlay="soft"
          caption={industry.spotlight}
        />
      </section>

      <section className="mt-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mute">
              выбранные профили
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              бренды категории
            </h2>
          </div>
          <Link
            href="/registry"
            className="inline-flex items-center gap-2 border border-ink/25 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-ink"
          >
            Как попасть в каталог
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {brands.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </section>

      <section className="mt-16 bg-accent-soft p-8 sm:p-10 lg:p-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
              следующий шаг
            </p>
            <h2 className="display-tight mt-5 max-w-3xl font-display text-4xl font-semibold text-ink sm:text-5xl">
              ваш бренд тоже здесь
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-mute">
              Расскажите о команде и проекте — мы поможем собрать карточку и покажем её в каталоге.
            </p>
          </div>
          <Link
            href="/registry"
            className="inline-flex shrink-0 items-center justify-center gap-3 bg-ink px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-accent"
          >
            Подать заявку
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
