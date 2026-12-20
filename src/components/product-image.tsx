type Props = {
  src?: string | null;
  alt: string;
  className?: string;
  emoji?: string;
};

export function ProductImage({ src, alt, className = "", emoji = "🪔" }: Props) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-cream-deep via-cream to-gold-soft/50 text-center ${className}`}
      role="img"
      aria-label={`${alt} — placeholder image`}
    >
      <span className="text-4xl opacity-70" aria-hidden>
        {emoji}
      </span>
      <span className="px-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft/70">
        Photo coming soon
      </span>
    </div>
  );
}
