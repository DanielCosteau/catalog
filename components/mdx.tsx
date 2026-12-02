import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ className, ...props }) => (
      <h2
        className={[
          "mt-10 font-display text-2xl font-semibold leading-tight tracking-tight text-ink first:mt-0 sm:text-3xl",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    ),
    p: ({ className, ...props }) => (
      <p
        className={["mt-4 text-base leading-7 text-mute sm:text-lg sm:leading-8", className]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    ),
    ul: ({ className, ...props }) => (
      <ul className={["mt-6 space-y-3", className].filter(Boolean).join(" ")} {...props} />
    ),
    li: ({ className, ...props }) => (
      <li
        className={[
          "flex gap-3 text-base leading-7 text-mute before:mt-2.5 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-accent before:content-['']",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    ),
    strong: ({ className, ...props }) => (
      <strong className={["font-semibold text-ink", className].filter(Boolean).join(" ")} {...props} />
    ),
    a: ({ className, ...props }) => (
      <a
        className={["text-ink underline decoration-line underline-offset-4 transition hover:decoration-accent", className]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    ),
    ...components,
  };
}
