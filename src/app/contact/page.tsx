import type { Metadata } from "next";
import { canon } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { ContactBlock } from "@/components/contact-block";
import { faqs } from "@/data/school";
import { SectionHeading } from "@/components/ui/section-heading";
import { Faq } from "@/components/faq";

export const metadata: Metadata = {
  title: "Contact Us: Address, Phone & Map",
  description: "Contact Kanyakumari Public School, Karuniapuram, Kottaram East, Kanyakumari 629702. Phone 04652 270 287, mobile +91 97917 88851. Office hours Monday to Saturday, 8:30 AM to 5:30 PM.",
  alternates: { canonical: canon("/contact") },
};

export default function ContactPage() {
  return (
    <>
      <PageHero photo="kanyakumari-sunrise" crumb="Contact" eyebrow="Get in touch" title="Come and see us by the sea" highlight="sea" text="Call, write or visit us in Kottaram East. We are happy to show you around." />
      <ContactBlock heading={false} />
      <section className="border-t border-ocean-100 bg-ivory py-16 sm:py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="FAQ" title="Questions parents often ask" />
          <div className="mx-auto mt-14 max-w-3xl">
            <Faq items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
