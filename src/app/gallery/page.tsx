import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery: Events, Sports, Annual Day & Campus",
  description: "Photos of Annual Day, Sports Day, celebrations and campus life at Kanyakumari Public School, Kanyakumari.",
  alternates: { canonical: canon("/gallery") },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero crumb="Gallery" eyebrow="Moments" title="Moments we treasure" highlight="treasure" text="Annual Day, Sports Day, celebrations and everyday life on our campus. Tap any picture to open it." />
      <section className="py-20">
        <div className="container-x">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
