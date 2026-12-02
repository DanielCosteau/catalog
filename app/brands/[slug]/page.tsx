import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BadgeCheck } from "lucide-react";
import { BrandCard } from "@/components/brand-card";
import { BrandLogo } from "@/components/brand-logo";
import { EditorialPhoto } from "@/components/editorial-photo";
import {
  getBrandBySlug,
  getBrands,
  getBrandsByIndustry,
  getIndustryBySlug,
} from "@/lib/content";
import { getBrandPhoto } from "@/lib/visuals";

export function generateStaticParams() {
  return getBrands().map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return {};
  }

  return {
    title: brand.name,
    description: brand.summary,
  };
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const industry = getIndustryBySlug(brand.industry);
  const related = getBrandsByIndustry(brand.industry)
    .filter((item) => item.slug !== brand.slug)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-shell px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <Link
        href={industry ? `/industries/${industry.slug}` : "/#brands"}
        className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mute transition hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        {industry ? industry.title : "Все бренды"}
      </Link>

      <section className="mt-10 grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-4">
              <BrandLogo name={brand.name} slug={brand.slug} size="md" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-mute">
                  {industry?.title ?? "Бренд"} · {brand.city}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                  {brand.status}
                </p>
              </div>
            </div>

            <h1 className="display-tight mt-8 max-w-3xl font-display text-5xl font-semibold text-ink sm:text-6xl lg:text-[6.6rem]">
              {brand.name}
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-mute sm:text-2xl sm:leading-9">
              {brand.tagline}
            </p>

            {brand.verified ? (
              <span className="mt-7 inline-flex items-center gap-2 bg-accent-soft px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                <BadgeCheck className="h-4 w-4" />
                Проверенный участник
              </span>
            ) : (
              <span className="mt-7 inline-flex items-center gap-2 border border-line px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">
                Профиль на проверке
              </span>
            )}
          </div>

          <p className="max-w-xl text-base leading-7 text-mute sm:text-lg sm:leading-8">
            {brand.summary}
          </p>

          <div className="flex flex-wrap gap-2">
            {brand.accents.map((accent) => (
              <span
                key={accent}
                className="border border-line px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-mute"
              >
                {accent}
              </span>
            ))}
          </div>
        </div>

        <EditorialPhoto
          src={getBrandPhoto(brand)}
          alt={`${brand.name} — визуальный образ бренда`}
          className="aspect-[4/5]"
          overlay="soft"
        />
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mute">
              о бренде
            </p>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-ink/80">{brand.description}</p>
          </div>

          <div className="grid gap-px border-t border-line bg-line sm:grid-cols-2">
            <div className="bg-paper py-6 pr-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
                кому подходит
              </p>
              <p className="mt-3 text-sm leading-6 text-ink/75">{brand.audience}</p>
            </div>
            <div className="bg-paper py-6 pl-0 sm:pl-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
                формат сотрудничества
              </p>
              <p className="mt-3 text-sm leading-6 text-ink/75">{brand.collaboration}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 sm:p-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
            связаться с брендом
          </p>
          <p className="mt-4 text-base leading-7 text-mute">
            Напишите команде напрямую, чтобы обсудить коллаборацию, событие или совместный проект.
          </p>
          <a
            href={brand.websiteUrl}
            className="mt-7 inline-flex w-full items-center justify-center gap-3 bg-ink px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-accent"
          >
            {brand.websiteLabel}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="mt-4 text-xs leading-6 text-fog">
            В демо-версии ссылка ведёт на заглушку. На следующем этапе сюда подключается реальный
            контакт бренда.
          </p>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mt-16">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mute">
                рядом в каталоге
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                ещё в этой индустрии
              </h2>
            </div>
            {industry ? (
              <Link
                href={`/industries/${industry.slug}`}
                className="hidden items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-mute transition hover:text-ink sm:inline-flex"
              >
                Все бренды
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
          <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <BrandCard key={item.slug} brand={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
