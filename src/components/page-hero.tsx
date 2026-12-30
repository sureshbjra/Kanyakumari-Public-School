import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Photo } from "./ui/photo";
import type { PhotoKey } from "@/data/photos";

/**
 * Banner for inner pages. A school photo under a deep navy overlay, with white
 * text on top so it stays easy to read. Gold is kept to small accents.
 * Rendered on the server with CSS-only motion, so it shows at once.
 */
export function PageHero({
  eyebrow,
  title,
  highlight,
  text,
  crumb,
  photo,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  text: string;
  crumb: string;
  photo?: PhotoKey;
}) {
  const words = title.split(" ");

  return (
    <section className="grain surface-royal relative isolate overflow-hidden pt-32 pb-14 text-white sm:pt-44 sm:pb-24">
      {photo && (
        <div aria-hidden className="parallax-hero absolute inset-x-0 -top-[16%] bottom-0 -z-10">
          <Photo name={photo} alt="" priority sizes="100vw" className="hero-zoom size-full opacity-60" />
        </div>
      )}
      {/* Dark overlays keep the white text readable over any photo */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-950 via-ocean-950/85 to-[#10265e]/55" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ocean-950/40 sm:bg-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ocean-950/80 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-sunrise-500 via-sunrise-300 to-sunrise-500" />

      <div className="container-x relative text-shadow-hero">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs tracking-[0.18em] text-white/75 uppercase">
          <Link href="/" className="py-2 transition-colors hover:text-white">Home</Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span className="text-sunrise-300">{crumb}</span>
        </nav>
        <p className="eyebrow rise mt-6 text-sunrise-300 sm:mt-10">{eyebrow}</p>
        <h1 className="rise rise-1 mt-4 max-w-3xl text-[2.25rem] leading-[1.1] font-normal text-white min-[400px]:text-[2.5rem] sm:mt-5 sm:text-6xl lg:text-[4.25rem]">
          {words.map((w, i) => (
            <span key={i}>
              {i > 0 && " "}
              {w === highlight ? <em className="font-normal italic">{w}</em> : w}
            </span>
          ))}
        </h1>
        <p className="rise rise-2 mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:mt-6 sm:text-lg">{text}</p>
      </div>
      <div aria-hidden className="container-x relative mt-10 sm:mt-16">
        <div className="h-px bg-gradient-to-r from-sunrise-400 via-white/20 to-transparent" />
      </div>
    </section>
  );
}
