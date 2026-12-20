import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  tone = "dark",
}: Props) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className="max-w-2xl">
        {eyebrow ? (
          <p
            className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
              tone === "dark" ? "text-saffron" : "text-gold"
            }`}
          >
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={`mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl ${
            tone === "dark" ? "text-maroon-deep" : "text-cream"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-3 text-sm leading-relaxed sm:text-base ${
              tone === "dark" ? "text-ink-soft" : "text-cream/75"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
