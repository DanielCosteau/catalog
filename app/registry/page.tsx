import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BadgeCheck, FileCheck2, Send } from "lucide-react";
import Registry from "@/content/pages/registry.mdx";
import { getBrands, getMetrics } from "@/lib/content";

export const metadata = {
  title: "Реестр",
  description:
    "Как бренд попадает в каталог: заявка, проверка данных, согласование карточки и публикация.",
};

const steps = [
  {
    title: "Заявка",
    text: "Расскажите о бренде, продукте и планах. Достаточно короткого письма и ссылок на профили.",
    icon: Send,
  },
  {
    title: "Проверка",
    text: "Уточняем контакты, историю и состав команды, чтобы карточка была точной и полезной.",
    icon: FileCheck2,
  },
  {
    title: "Публикация",
    text: "Собираем описание и визуальные материалы, согласовываем финальный вид и открываем профиль.",
    icon: BadgeCheck,
  },
];

export default function RegistryPage() {
  const metrics = getMetrics();
  const brands = getBrands();

  return (
    <div className="mx-auto max-w-shell px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mute transition hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        На главную
      </Link>

      <section className="mt-10 grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="mb-6 inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-mute">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            реестр
          </p>
          <h1 className="display-tight max-w-4xl font-display text-5xl font-semibold text-ink sm:text-6xl lg:text-[7rem]">
            проверенные <span className="text-accent">бренды</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-mute">
            Реестр — это не бюрократическая форма, а понятный способ показать, что бренд реальный,
            открытый к диалогу и готов публиковать актуальную информацию.
          </p>
        </div>

        <div className="bg-accent-soft p-8 sm:p-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
            сейчас в каталоге
          </p>
          <div className="mt-6 flex items-baseline gap-3">
            <p className="font-display text-6xl font-semibold tracking-tight text-ink">{brands.length}</p>
            <p className="text-sm font-medium text-mute">брендов</p>
          </div>
          <div className="mt-6 space-y-3 border-t border-accent/15 pt-5 text-sm text-mute">
            <p className="flex items-center justify-between gap-4">
              <span>Проверенные профили</span>
              <span className="font-semibold text-ink">{brands.filter((brand) => brand.verified).length}</span>
            </p>
            <p className="flex items-center justify-between gap-4">
              <span>На проверке</span>
              <span className="font-semibold text-ink">{brands.filter((brand) => !brand.verified).length}</span>
            </p>
            <p className="flex items-center justify-between gap-4">
              <span>Индустрии</span>
              <span className="font-semibold text-ink">3</span>
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mute">как это устроено</p>
          <div className="mt-8 space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="grid grid-cols-[auto_1fr] gap-5 border-t border-line pt-6">
                  <div className="flex h-11 w-11 items-center justify-center bg-white text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                        {step.title}
                      </h2>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-fog">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-mute">{step.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white p-8 sm:p-10">
          <Registry />
        </div>
      </section>

      <section className="mt-16">
        <div className="grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="bg-paper py-6 pr-6">
              <p className="font-display text-4xl font-semibold tracking-tight text-ink">{metric.value}</p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
                {metric.label}
              </p>
              <p className="mt-3 text-sm leading-6 text-mute">{metric.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 bg-ink p-8 text-white sm:p-10 lg:p-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
              следующий шаг
            </p>
            <h2 className="display-tight mt-5 max-w-3xl font-display text-4xl font-semibold sm:text-5xl">
              расскажите о своём бренде
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/60">
              Напишите пару слов о команде и проекте. Мы ответим, зададим вопросы и предложим
              удобный формат знакомства.
            </p>
          </div>
          <a
            href="mailto:hello@creative-registry.example"
            className="inline-flex shrink-0 items-center justify-center gap-3 bg-white px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:bg-accent hover:text-white"
          >
            Написать нам
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
