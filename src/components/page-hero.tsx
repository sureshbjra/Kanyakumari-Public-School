import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Photo } from "./ui/photo";
import type { PhotoKey } from "@/data/photos";

/**
 * Banner for inner pages. Crisp school photo under a deep royal navy overlay,
 * fast CSS-only entrance motion, and glowing metallic gold highlight word.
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
    <section className="grain surface-royal relative isolate overflow-hidden pt-28 pb-12 text-white sm:pt-40 sm:pb-20">
      {photo && (
        <div aria-hidden className="parallax-hero absolute inset-x-0 -top-[16%] bottom-0 -z-10">
          <Photo name={photo} alt="" priority sizes="100vw" className="hero-zoom size-full opacity-55" />
        </div>
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-950 via-ocean-950/82 to-[#10265e]/50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ocean-950/35 sm:bg-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ocean-950/80 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-sunrise-500 via-sunrise-200 to-sunrise-500" />

      <div className="container-x relative text-shadow-hero">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] tracking-[0.18em] text-white/75 uppercase sm:text-xs">
          <Link href="/" className="py-1.5 transition-colors hover:text-white">Home</Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span className="text-sunrise-300">{crumb}</span>
        </nav>
        <p className="glass-gold rise mt-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[10.5px] font-semibold tracking-[0.2em] uppercase sm:mt-8 sm:text-[11px]">
          <span aria-hidden className="size-1.5 rounded-full bg-sunrise-300" />
          {eyebrow}
        </p>
        <h1 className="rise rise-1 mt-4 max-w-3xl text-[2rem] leading-[1.1] font-bold tracking-[-0.03em] text-white min-[400px]:text-[2.35rem] sm:mt-5 sm:text-5xl lg:text-[3.85rem]">
          {words.map((w, i) => (
            <span key={i}>
              {i > 0 && " "}
              {w === highlight ? <em className="kinetic-shimmer font-extrabold italic">{w}</em> : w}
            </span>
          ))}
        </h1>
        <p className="rise rise-2 mt-4 max-w-xl text-[15px] leading-relaxed text-white/90 sm:mt-5 sm:text-lg">{text}</p>
      </div>
      <div aria-hidden className="container-x relative mt-8 sm:mt-14">
        <div className="h-px bg-gradient-to-r from-sunrise-400 via-white/25 to-transparent" />
      </div>
    </section>
  );
}
