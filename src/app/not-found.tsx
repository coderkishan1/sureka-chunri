import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-2xl place-items-center px-4 py-16 text-center">
      <div>
        <p className="text-5xl" aria-hidden>
          🪔
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-maroon-deep">
          This page is not in the sampler
        </h1>
        <p className="mt-3 text-sm text-ink-soft">
          The page you were looking for does not exist in this demo store. Browse
          the catalogue or build a sampler kit instead.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/catalogue"
            className="rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-maroon-deep"
          >
            Browse catalogue
          </Link>
          <Link
            href="/"
            className="rounded-full border border-maroon/25 px-5 py-2.5 text-sm font-semibold text-maroon-deep transition hover:bg-cream-deep"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
