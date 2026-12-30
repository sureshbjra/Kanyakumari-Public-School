import { faqs, school } from "@/data/school";

export function SchoolJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["School", "EducationalOrganization"],
    "@id": `${school.siteUrl}/#school`,
    name: school.name,
    alternateName: school.alias,
    url: school.siteUrl,
    logo: `${school.siteUrl}/icon.svg`,
    image: `${school.siteUrl}/opengraph-image`,
    foundingDate: String(school.founded),
    description: `${school.board} ${school.type.toLowerCase()}, ${school.medium}, ${school.classes}.`,
    telephone: school.phones.map((p) => `+91 ${p.replace(/^0/, "")}`),
    email: school.email.value,
    address: {
      "@type": "PostalAddress",
      streetAddress: school.address.street,
      addressLocality: school.address.city,
      addressRegion: school.address.state,
      postalCode: school.address.pincode,
      addressCountry: school.address.country,
    },
    areaServed: ["Kanyakumari", "Kottaram", "Nagercoil", "Agastheeswaram"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:30",
      closes: "17:30",
    },
    sameAs: [school.facebook.url],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
}
