import { marqueeWords } from "@/data/school";

export function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div className="relative mt-10 border-y border-ocean-100 bg-white/60 py-4 backdrop-blur [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-heading text-xl font-semibold whitespace-nowrap text-ocean-900/80 sm:text-2xl">
            {w}
            <span className="size-2 rounded-full bg-sunrise-400" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
