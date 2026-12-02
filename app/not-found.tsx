import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="display-tight font-display text-8xl font-semibold text-ink sm:text-9xl">
        4<span className="text-accent">0</span>4
      </p>
      <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Страница не найдена
      </h1>
      <p className="mt-5 max-w-md text-base leading-7 text-mute">
        Возможно, раздел ещё не опубликован или ссылка ведёт на устаревший маршрут внутри каталога.
      </p>
      <Link
        href="/"
        className="mt-8 bg-ink px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-accent"
      >
        Вернуться на главную
      </Link>
    </div>
  );
}
