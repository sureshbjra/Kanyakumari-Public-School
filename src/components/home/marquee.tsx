const items = ["ICSE", "ISC", "Smart classes", "Science labs", "Library", "Sports", "Arts", "Transport"];

/** Kinetic type band: two rows of words drifting in opposite directions. */
export function Marquee() {
  const row = (outline: boolean) => (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8 sm:gap-12">
          <span
            className={
              outline
                ? "font-heading text-3xl text-transparent italic [-webkit-text-stroke:1px_rgba(244,205,102,0.75)] sm:text-5xl"
                : "font-heading text-3xl text-white sm:text-5xl"
            }
          >
            {t}
          </span>
          <span aria-hidden className="size-2 rotate-45 bg-sunrise-400" />
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="What we offer" className="relative overflow-hidden border-y border-white/10 bg-ocean-950 py-7 sm:py-10">
      <div className="group flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        <div aria-hidden className="flex">{row(false)}</div>
      </div>
      <div aria-hidden className="mt-4 flex w-max animate-marquee [animation-direction:reverse] sm:mt-6">
        {row(true)}
        {row(true)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ocean-950 to-transparent sm:w-32" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ocean-950 to-transparent sm:w-32" />
    </section>
  );
}
