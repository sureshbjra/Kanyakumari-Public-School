import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { facilities } from "@/data/school";
import { PageHero } from "@/components/page-hero";
import { FacilityCards } from "@/components/facility-cards";
import { GalleryGrid } from "@/components/gallery-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { AdmissionCTA } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "Facilities: Classrooms, Labs, Library, Sports & Transport",
  description: "Classrooms, science and computer labs, library, sports, arts, transport and safety at Kanyakumari Public School, Kottaram East, Kanyakumari.",
  alternates: { canonical: canon("/facilities") },
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHero photo="computer-lab" crumb="Facilities" eyebrow="Our campus" title="A campus made for curious minds" highlight="curious" text="Classrooms, labs, a library, sports and safe transport, on one caring campus near the sea." />
      <section className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container-x">
          <FacilityCards items={facilities} />
        </div>
      </section>
      <section className="bg-ivory py-16 sm:py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Around campus" title="A glimpse of school life" />
          <div className="mt-14">
            <GalleryGrid limit={8} showFilters={false} />
          </div>
        </div>
      </section>
      <AdmissionCTA />
    </>
  );
}
