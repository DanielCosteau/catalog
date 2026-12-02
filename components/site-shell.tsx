import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { getSiteConfig } from "@/lib/content";

const navigation = [
  { href: "/#brands", label: "Каталог" },
  { href: "/#industries", label: "Индустрии" },
  { href: "/#about", label: "О проекте" },
  { href: "/registry", label: "Реестр" },
];

const site = getSiteConfig();

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="border-b border-line bg-white/70">
        <div className="mx-auto flex max-w-shell items-center justify-between gap-4 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-mute sm:px-6 lg:px-10">
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {site.region}
          </p>
          <p className="hidden sm:block">Каталог креативных индустрий · 2026</p>
          <p className="hidden lg:block">Мода · Гастрономия · Музыка</p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-shell items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-10">
          <Link href="/" className="group flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center bg-ink font-display text-sm font-semibold tracking-tight text-white transition group-hover:bg-accent">
              64
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-semibold tracking-tight text-ink">
                {site.shortName}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-mute">
                Саратовская область
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-line text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/70 transition hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/registry"
              className="hidden items-center gap-2 bg-ink px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-accent lg:inline-flex"
            >
              Стать участником
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <details className="group relative lg:hidden">
              <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center border border-line bg-card text-ink">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Открыть меню</span>
              </summary>
              <div className="absolute right-0 top-14 z-50 w-60 border border-line bg-card p-2 shadow-soft">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink/75 transition hover:bg-paper hover:text-ink"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/registry"
                  className="mt-1 flex items-center justify-between bg-ink px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  Стать участником
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-24 bg-night text-white">
        <div className="mx-auto max-w-shell px-4 pt-16 sm:px-6 lg:px-10 lg:pt-20">
          <div className="flex flex-col gap-10 border-b border-white/15 pb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/45">
                {site.region}
              </p>
              <p className="display-tight mt-4 max-w-3xl font-display text-5xl font-semibold lowercase text-white sm:text-6xl lg:text-[5.5rem]">
                креативные индустрии
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#brands"
                className="bg-white px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:bg-accent hover:text-white"
              >
                Смотреть каталог
              </Link>
              <Link
                href="/registry"
                className="border border-white/30 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:border-white"
              >
                Подать заявку
              </Link>
            </div>
          </div>

          <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <p className="font-display text-xl font-semibold">{site.shortName}</p>
              <p className="max-w-xs text-sm leading-6 text-white/55">{site.description}</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Мода · Гастрономия · Музыка
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Разделы
              </p>
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-white/70 transition hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="space-y-3 text-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Индустрии
              </p>
              <Link href="/industries/moda" className="block text-white/70 transition hover:text-white">
                Мода
              </Link>
              <Link
                href="/industries/gastronomy"
                className="block text-white/70 transition hover:text-white"
              >
                Гастрономия
              </Link>
              <Link href="/industries/music" className="block text-white/70 transition hover:text-white">
                Музыка
              </Link>
            </div>

            <div className="space-y-3 text-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Связь
              </p>
              <a
                href="mailto:hello@creative-registry.example"
                className="block text-white/70 transition hover:text-white"
              >
                hello@creative-registry.example
              </a>
              <p className="text-white/45">Партнёрства, коллаборации и заявки на участие</p>
              <div className="flex gap-4 pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
                <a href="#" className="transition hover:text-white">
                  Telegram
                </a>
                <a href="#" className="transition hover:text-white">
                  VK
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/15 py-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} · Каталог креативных индустрий</p>
            <p>Саратовская область · Данные демонстрационные</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
