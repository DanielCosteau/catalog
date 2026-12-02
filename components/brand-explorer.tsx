"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Brand, Industry } from "@/lib/content";
import { BrandCard } from "@/components/brand-card";

export function BrandExplorer({
  brands,
  industries,
}: {
  brands: Brand[];
  industries: Industry[];
}) {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return brands.filter((brand) => {
      const matchesIndustry = active === "all" || brand.industry === active;
      const matchesQuery =
        normalized.length === 0 ||
        [brand.name, brand.tagline, brand.summary, brand.city, ...brand.accents]
          .join(" ")
          .toLowerCase()
          .includes(normalized);

      return matchesIndustry && matchesQuery;
    });
  }, [active, brands, query]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActive("all")}
            aria-pressed={active === "all"}
            className={`whitespace-nowrap px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              active === "all"
                ? "bg-ink text-white"
                : "border border-line bg-card text-mute hover:border-ink hover:text-ink"
            }`}
          >
            Все бренды
          </button>
          {industries.map((industry) => (
            <button
              key={industry.slug}
              type="button"
              onClick={() => setActive(industry.slug)}
              aria-pressed={active === industry.slug}
              className={`whitespace-nowrap px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                active === industry.slug
                  ? "bg-ink text-white"
                  : "border border-line bg-card text-mute hover:border-ink hover:text-ink"
              }`}
            >
              {industry.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-fog sm:block">
            {String(filtered.length).padStart(2, "0")} / {String(brands.length).padStart(2, "0")}
          </span>
          <label className="flex w-full items-center gap-2 border border-line bg-card px-3 py-2.5 lg:w-72">
            <Search className="h-4 w-4 shrink-0 text-fog" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Найти бренд или город"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-fog"
            />
          </label>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-line bg-card p-10 text-center">
          <p className="font-display text-2xl font-semibold text-ink">Ничего не нашлось</p>
          <p className="mt-2 text-sm text-mute">
            Попробуйте другой запрос или сбросьте фильтр по индустрии.
          </p>
          <button
            type="button"
            onClick={() => {
              setActive("all");
              setQuery("");
            }}
            className="mt-6 bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-accent"
          >
            Сбросить
          </button>
        </div>
      )}
    </div>
  );
}
