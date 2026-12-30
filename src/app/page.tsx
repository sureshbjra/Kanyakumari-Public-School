import { Hero } from "@/components/home/hero";
import { Bento } from "@/components/home/bento";
import { Journey } from "@/components/home/journey";
import { Counters } from "@/components/home/counters";
import {
  AboutSummary, AcademicsPreview, AdmissionCTA, EventsAndGallery, FacilitiesPreview, NoticeBoard, Testimonials,
} from "@/components/home/sections";
import { ContactBlock } from "@/components/contact-block";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSummary />
      <Bento />
      <AcademicsPreview />
      <Journey />
      <FacilitiesPreview />
      <Counters />
      <EventsAndGallery />
      <Testimonials />
      <NoticeBoard />
      <AdmissionCTA />
      <ContactBlock />
    </>
  );
}
