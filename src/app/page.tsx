import { Hero } from "@/components/home/hero";
import { Bento } from "@/components/home/bento";
import { Journey } from "@/components/home/journey";
import { Marquee } from "@/components/home/marquee";
import {
  AboutSummary, AcademicsPreview, AdmissionCTA, EventsAndGallery, FacilitiesPreview, NoticeBoard,
} from "@/components/home/sections";
import { ContactBlock } from "@/components/contact-block";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutSummary />
      <Bento />
      <AcademicsPreview />
      <FacilitiesPreview />
      <Journey />
      <EventsAndGallery />
      <NoticeBoard />
      <AdmissionCTA />
      <ContactBlock />
    </>
  );
}
