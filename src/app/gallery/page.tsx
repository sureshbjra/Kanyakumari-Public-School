import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery: Events, Sports, Annual Day & Campus",
  description: "Annual Day, Sports Day, celebrations and everyday school life: the gallery of Kanyakumari Public School, Kanyakumari.",
  alternates: { canonical: canon("/gallery") },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero photo="dance-stage" crumb="Gallery" eyebrow="Moments" title="Moments we treasure" highlight="treasure" text="Annual Day, Sports Day, celebrations and everyday school life. Tap any picture to open it." />
      <section className="bg-white py-16 sm:py-24 lg:py-28">
        <div className="container-x">
          <GalleryGrid />
          <p className="mt-10 text-center text-sm text-slate-500">
            Representative photos of school life in India, from Unsplash.
          </p>
        </div>
      </section>
    </>
  );
}
