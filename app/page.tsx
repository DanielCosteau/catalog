import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Quote } from "lucide-react";
import { BrandExplorer } from "@/components/brand-explorer";
import { EditorialPhoto } from "@/components/editorial-photo";
import { IndustryCard } from "@/components/industry-card";
import { SectionHeading } from "@/components/section-heading";
import Manifesto from "@/content/pages/manifesto.mdx";
import {
  getBrands,
  getFaq,
  getIndustries,
  getMetrics,
} from "@/lib/content";
import { pluralRu } from "@/lib/utils";
import { photos } from "@/lib/visuals";

const partners = [
  "Институты развития",
  "Городские пространства",
  "Креативные кластеры",
  "Медиа",
  "Образование",
  "Фестивали",
];

export default function HomePage() {
  const industries = getIndustries();
  const brands = getBrands();
  const metrics = getMetrics();
  const faq = getFaq();
  const cities = new Set(brands.map((brand) => brand.city)).size;

  return (
    <div>
      {/* HERO — редакционная витрина в духе nn-creative */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto max-w-shell px-4 pb-8 pt-12 sm:px-6 lg:px-10 lg:pb-10 lg:pt-20">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="mb-6 inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-mute">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Каталог креативных индустрий
              </p>
              <h1 className="display-tight max-w-5xl font-display text-6xl font-semibold text-ink sm:text-7xl lg:text-[7.4rem]">
                креативные индустрии{" "}
                <span className="text-accent">Саратовской области</span>
              </h1>
            </div>

            <div className="space-y-7 lg:pb-2">
              <p className="max-w-xl text-lg leading-8 text-mute sm:text-xl sm:leading-9">
                Витрина локальных брендов и команд. Мода, гастрономия и музыка — три направления,
                в которых регион звучит особенно уверенно.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#brands"
                  className="inline-flex items-center justify-center gap-3 bg-ink px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-accent"
                >
                  Смотреть бренды
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/registry"
                  className="inline-flex items-center justify-center gap-3 border border-ink/25 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-ink"
                >
                  Как попасть в каталог
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-fog">
                <span>
                  {industries.length}{" "}
                  {pluralRu(industries.length, "индустрия", "индустрии", "индустрий")}
                </span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>
                  {brands.length} {pluralRu(brands.length, "бренд", "бренда", "брендов")}
                </span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span>
                  {cities} {pluralRu(cities, "город", "города", "городов")}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-10">
          <EditorialPhoto
            src={photos.hero}
            alt="Городская среда и культурная сцена Саратовской области"
            className="aspect-[16/9] min-h-[320px] sm:aspect-[21/9]"
            label="Саратовская область / 2026"
            overlay="dark"
          >
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                <p className="max-w-2xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                  <span className="block sm:inline">мода.</span>{" "}
                  <span className="block sm:inline">гастрономия.</span>{" "}
                  <span className="block sm:inline">музыка.</span>
                </p>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
                  листайте ↓
                </span>
              </div>
            </div>
          </EditorialPhoto>
        </div>

        <div className="mx-auto mt-10 max-w-shell px-4 sm:px-6 lg:px-10">
          <div className="grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="bg-paper py-6 pr-6">
                <p className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-mute">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* О ПРОЕКТЕ */}
      <section id="about" className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <SectionHeading
          eyebrow="о проекте"
          title="витрина, в которой видно людей"
          description="Каталог собирает локальные бренды в одном пространстве и показывает их так, чтобы захотелось познакомиться ближе."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl">
            <Manifesto />
          </div>

          <div className="space-y-6 self-start lg:sticky lg:top-28">
            <EditorialPhoto
              src={photos.about}
              alt="Команда проекта обсуждает витрину локальных брендов"
              className="aspect-[4/3]"
              overlay="soft"
              caption="Редакционный подход: история, визуальный язык и прямой контакт."
            />

            <div className="relative overflow-hidden bg-accent-soft p-8 sm:p-10">
              <Quote className="h-9 w-9 text-accent" />
              <p className="mt-6 font-display text-xl font-medium leading-8 text-ink sm:text-2xl sm:leading-9">
                «Сильная витрина начинается не с логотипов, а с людей, которые стоят за брендом».
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-accent/15 pt-5">
                <BadgeCheck className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-sm font-semibold text-ink">Команда каталога</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
                    Редакция и кураторская группа
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ИНДУСТРИИ */}
      <section id="industries" className="border-y border-line bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="приоритетные индустрии"
            title="три направления"
            description="С этих индустрий начинается каталог. У каждой — своя страница, свои бренды и свой визуальный ритм."
            action={
              <Link
                href="#brands"
                className="inline-flex items-center gap-2 border border-ink/25 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-ink"
              >
                Все бренды
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {industries.map((industry, index) => (
              <IndustryCard key={industry.slug} industry={industry} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* БРЕНДЫ */}
      <section id="brands" className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <SectionHeading
          eyebrow="каталог брендов"
          title="локальные имена"
          description="Проверенные бренды и проекты, которые уже работают в регионе. Фильтруйте по индустрии или ищите по названию и городу."
          action={
            <Link
              href="/registry"
              className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-accent"
            >
              Стать участником
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-10">
          <BrandExplorer brands={brands} industries={industries} />
        </div>
      </section>

      {/* ПАРТНЁРЫ */}
      <section className="border-y border-line bg-white py-14">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-mute">
            партнёры и сообщества
          </p>
          <div className="mt-8 grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((partner) => (
              <div
                key={partner}
                className="flex min-h-[88px] items-center justify-center bg-white px-4 text-center font-display text-sm font-semibold leading-tight text-ink/55"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-shell px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
        <SectionHeading
          eyebrow="вопросы"
          title="коротко о главном"
          description="Если нужного ответа нет, напишите нам — поможем разобраться."
        />
        <div className="mt-10 grid gap-x-12 lg:grid-cols-2">
          {faq.map((item) => (
            <details key={item.question} className="group border-t border-line py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                <span className="font-display text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl">
                  {item.question}
                </span>
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line font-display text-sm text-ink transition group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-white">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-mute sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto max-w-shell px-4 pb-24 sm:px-6 lg:px-10">
        <div className="grid overflow-hidden bg-accent-soft lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-8 sm:p-10 lg:p-14">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">
              стать участником
            </p>
            <h2 className="display-tight mt-6 max-w-2xl font-display text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
              покажите свой бренд тем, кто ищет локальное
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-mute sm:text-lg">
              Расскажите о команде, продукте и планах. Мы поможем собрать карточку, проверим данные
              и покажем бренд в каталоге.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/registry"
                className="inline-flex items-center justify-center gap-3 bg-ink px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-accent"
              >
                Подать заявку
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:hello@creative-registry.example"
                className="inline-flex items-center justify-center gap-3 border border-ink/25 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-ink"
              >
                Написать нам
              </a>
            </div>
          </div>
          <EditorialPhoto
            src={photos.cta}
            alt="Событие локального креативного сообщества"
            className="min-h-[320px] lg:min-h-full"
            overlay="soft"
          />
        </div>
      </section>
    </div>
  );
}
