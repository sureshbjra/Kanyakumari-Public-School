import type { PhotoKey } from "./photos";
/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Kanyakumari Public School — ALL SITE CONTENT LIVES IN THIS ONE FILE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Anything marked  tbc: true  or commented  // [TO CONFIRM]  came from public
 *  listing sites or is a draft. Check it with the school before going live.
 *  On the website, every "tbc" item shows a small amber dot so it is easy to
 *  spot. To hide the dots, set NEXT_PUBLIC_SHOW_TBC=false.
 *
 *  Numbers left as null are not shown at all (no made-up figures).
 *  Testimonials are left empty on purpose: add real parent quotes only.
 */

export type Confirmable<T> = { value: T; tbc?: boolean };

const FOUNDED = 1980;

export const school = {
  name: "Kanyakumari Public School",
  shortName: "KPS",
  alias: "Kaypeeyes",
  tagline: "Rooted in Excellence Since 1980",
  subline: "ICSE & ISC education from Nursery to Grade 12 in Kanyakumari",
  tamilWelcome: "கன்னியாகுமரி பப்ளிக் பள்ளிக்கு உங்களை அன்புடன் வரவேற்கிறோம்",
  founded: FOUNDED,
  // Fixed on purpose so server and browser always agree. Update each year if you like.
  yearsOfService: 45,
  board: "ICSE / ISC (CISCE)",
  medium: "English medium",
  type: "Co-educational day school",
  classes: "Nursery to Grade 12",
  admissionsYear: "2027–28",

  principal: { value: "Mrs. Karuna David", tbc: true } as Confirmable<string>, // [TO CONFIRM]

  address: {
    street: "Karuniapuram, Kottaram East",
    city: "Kanyakumari",
    state: "Tamil Nadu",
    pincode: "629702",
    country: "IN",
  },
  // Approximate map point for Kottaram, Kanyakumari. [TO CONFIRM] exact pin with the school.
  geo: { lat: 8.1247, lng: 77.5136, tbc: true },
  mapQuery: "Kanyakumari Public School, Kottaram East, Kanyakumari 629702",

  // Confirmed by the school (Dec 30, 2026): office landline and mobile.
  phones: ["04652 270 287", "+91 97917 88851"],
  landline: "04652 270 287",
  mobile: "+91 97917 88851",
  email: { value: "kanyakumaripublicschool80@gmail.com" } as Confirmable<string>, // confirmed
  // WhatsApp uses the school mobile. Set to null to send WhatsApp buttons to the enquiry form instead.
  whatsapp: "+91 97917 88851" as string | null,
  officeHours: "Monday to Saturday, 8:30 AM to 5:30 PM",
  facebook: {
    label: "Kanyakumari Public School - Kaypeeyes",
    // [TO CONFIRM] paste the exact Facebook page link here.
    url: "https://www.facebook.com/search/top?q=Kanyakumari%20Public%20School%20Kaypeeyes",
  },

  // Production domain. [TO CONFIRM] change once the school's domain is known.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kanyakumaripublicschool.in",
};

/** E.164 form: "04652 270 287" -> "+914652270287", "+91 97917 88851" -> "+919791788851" */
export const e164 = (p: string) => {
  const d = p.replace(/\D/g, "");
  return d.startsWith("91") && d.length === 12 ? `+${d}` : `+91${d.replace(/^0/, "")}`;
};
export const telHref = (p: string) => `tel:${e164(p)}`;

export const whatsappHref = (text = "Hello, I would like to know about admissions 2027–28.") =>
  school.whatsapp
    ? `https://wa.me/${school.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`
    : "/contact#enquiry";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/facilities", label: "Facilities" },
  { href: "/admissions", label: "Admissions" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news-events", label: "News & Events" },
  { href: "/contact", label: "Contact" },
];

export const marqueeWords = [
  "ICSE",
  "ISC",
  "Smart Classes",
  "Sports",
  "Arts",
  "Science Labs",
  "Library",
  "Transport",
];

/* ── Counters ────────────────────────────────────────────────────────────────
   Only real numbers are shown. Fill students / teachers / results to show them. */
export const counters: { label: string; value: number | null; suffix?: string; tbc?: boolean }[] = [
  { label: "Years since 1980", value: school.yearsOfService, suffix: "+" },
  { label: "Class levels, Nursery to 12", value: 14 },
  { label: "Board streams, ICSE & ISC", value: 2 },
  { label: "Students", value: null, suffix: "+", tbc: true }, // [TO CONFIRM]
  { label: "Teachers", value: null, suffix: "+", tbc: true }, // [TO CONFIRM]
  { label: "Board results pass %", value: null, suffix: "%", tbc: true }, // [TO CONFIRM]
];

/* ── Why choose us (bento grid) ─────────────────────────────────────────── */
export type BentoIcon =
  | "trust" | "curriculum" | "teachers" | "labs" | "library" | "sports" | "culture" | "transport" | "safe";

export const whyChoose: { icon: BentoIcon; title: string; text: string; size: "lg" | "md" | "sm" }[] = [
  {
    icon: "trust",
    title: "45+ years of trust",
    text: "Since 1980, families across Kanyakumari have trusted us with their children's first steps and their biggest exams.",
    size: "lg",
  },
  {
    icon: "curriculum",
    title: "ICSE & ISC curriculum",
    text: "A CISCE pathway from Nursery to Grade 12 that values understanding, English fluency and clear thinking.",
    size: "md",
  },
  {
    icon: "teachers",
    title: "Caring, experienced teachers",
    text: "Teachers who know every child by name and guide them patiently.",
    size: "sm",
  },
  {
    icon: "labs",
    title: "Science & computer labs",
    text: "Hands-on experiments and practical work that make lessons real.",
    size: "sm",
  },
  {
    icon: "library",
    title: "Library",
    text: "A reading habit built early, with books for every age.",
    size: "sm",
  },
  {
    icon: "sports",
    title: "Sports & fitness",
    text: "Games, athletics and sports days that build teamwork and confidence.",
    size: "md",
  },
  {
    icon: "culture",
    title: "Arts & cultural programmes",
    text: "Music, dance, drama and art that let every talent shine on stage.",
    size: "sm",
  },
  {
    icon: "transport",
    title: "School transport",
    text: "Bus routes that bring children safely to campus and home again.",
    size: "sm",
  },
  {
    icon: "safe",
    title: "A safe, caring campus",
    text: "A secure, supervised campus where children feel at home.",
    size: "md",
  },
];

/* ── Journey (Nursery → Grade 12) ───────────────────────────────────────── */
export const journey = [
  { stage: "Nursery & KG", text: "Play, stories, songs and first letters in a warm, joyful classroom." },
  { stage: "Primary (1–5)", text: "Strong foundations in reading, numbers, science and good habits." },
  { stage: "Middle (6–8)", text: "Curiosity grows with labs, projects, sports and the arts." },
  { stage: "ICSE (9–10)", text: "Focused preparation for the ICSE board examination." },
  { stage: "ISC (11–12)", text: "Stream-based study for the ISC examination and the road to college." },
];

/* ── Academics ─────────────────────────────────────────────────────────── */
export const academics = {
  intro:
    "Kanyakumari Public School follows the Council for the Indian School Certificate Examinations (CISCE): the ICSE up to Grade 10 and the ISC in Grades 11 and 12, taught in English.",
  levels: [
    {
      id: "early",
      photo: "hands-on-craft" as PhotoKey,
      label: "Early Years",
      grades: "Nursery, LKG, UKG",
      points: [
        "Learning through play, rhymes, stories and art",
        "Phonics, early numbers and fine-motor activities",
        "Gentle routines that build confidence and friendship",
      ],
    },
    {
      id: "primary",
      photo: "writing-practice" as PhotoKey,
      label: "Primary",
      grades: "Grades 1 to 5",
      points: [
        "English, Mathematics, Environmental Studies, a second language",
        "Reading programmes, library periods and computer basics",
        "Activity-based learning with regular, caring feedback",
      ],
    },
    {
      id: "middle",
      photo: "blackboard" as PhotoKey,
      label: "Middle School",
      grades: "Grades 6 to 8",
      points: [
        "Separate sciences introduced with lab work",
        "History, Geography, Computer Studies and languages",
        "Projects, quizzes, clubs and inter-house events",
      ],
    },
    {
      id: "icse",
      photo: "computer-lab" as PhotoKey,
      label: "ICSE",
      grades: "Grades 9 and 10",
      points: [
        "Preparation for the ICSE examination conducted by CISCE",
        "Regular tests, revision plans and parent updates",
        "Guidance for choosing the right ISC stream",
      ],
    },
    {
      id: "isc",
      photo: "classroom" as PhotoKey,
      label: "ISC",
      grades: "Grades 11 and 12",
      points: [
        "Stream-based study for the ISC examination",
        "Streams offered: [TO CONFIRM] e.g. Science, Commerce, Humanities",
        "Career guidance and preparation for higher studies",
      ],
      tbc: true,
    },
  ],
  approach: [
    { title: "Understanding over memorising", text: "Children learn why, not just what, through questions, experiments and discussion." },
    { title: "English fluency", text: "Daily speaking, reading and writing in English, with respect for Tamil and our culture." },
    { title: "Every child noticed", text: "Regular assessments and parent meetings so no child is left behind." },
    { title: "Values and discipline", text: "Kindness, honesty and responsibility are part of everyday school life." },
  ],
};

/* ── Facilities ────────────────────────────────────────────────────────── */
export type FacilityIcon = "class" | "lab" | "computer" | "library" | "sports" | "transport" | "safety" | "arts";

export const facilities: { icon: FacilityIcon; title: string; text: string; tbc?: boolean; photo?: PhotoKey }[] = [
  { icon: "class", photo: "classroom", title: "Bright classrooms", text: "Airy, well-lit classrooms designed for focused, comfortable learning." },
  { icon: "lab", photo: "science-lab", title: "Science laboratories", text: "Physics, Chemistry and Biology labs for practical work.", tbc: true },
  { icon: "computer", photo: "computer-lab", title: "Computer lab", text: "Computer studies from the primary years, with guided practice." , tbc: true },
  { icon: "library", photo: "library", title: "Library", text: "A quiet reading room with books, reference material and magazines." },
  { icon: "sports", photo: "cricket", title: "Sports & playground", text: "Open space for games, athletics, drills and sports day." },
  { icon: "arts", photo: "classical-dancer", title: "Music, dance & art", text: "Room for creative expression, practice and stage programmes." },
  { icon: "transport", title: "Transport", text: "School buses covering routes around Kanyakumari.", tbc: true },
  { icon: "safety", photo: "students-waving", title: "Safety & care", text: "Supervised campus, first-aid support and clear pick-up routines.", tbc: true },
];

/* ── Admissions ────────────────────────────────────────────────────────── */
export const admissions = {
  steps: [
    { title: "Enquire", text: "Call the school office, visit us, or send the enquiry form on this website." },
    { title: "Visit the campus", text: "Meet our team, see the classrooms and ask your questions." },
    { title: "Collect & submit the form", text: "Fill in the application form and submit it with the documents listed below." },
    { title: "Interaction", text: "A friendly interaction or assessment, depending on the class applied for.", },
    { title: "Confirm admission", text: "Pay the admission fees at the office and collect the joining details." },
  ],
  eligibility: [
    { grade: "Nursery", rule: "Age criteria as per school policy [TO CONFIRM]" },
    { grade: "LKG / UKG", rule: "Age criteria as per school policy [TO CONFIRM]" },
    { grade: "Grades 1 to 9", rule: "Previous class report card and transfer certificate" },
    { grade: "Grade 11 (ISC)", rule: "Grade 10 results; stream allotted on merit [TO CONFIRM]" },
  ],
  documents: [
    "Birth certificate (copy)",
    "Recent passport-size photographs of the child",
    "Aadhaar card of the child and parents (copy)",
    "Transfer certificate from the previous school (Grade 1 upwards)",
    "Previous year's report card (Grade 1 upwards)",
    "Community certificate, if applicable",
  ],
  documentsTbc: true, // [TO CONFIRM] exact list with the school office
};

/* ── About ─────────────────────────────────────────────────────────────── */
export const about = {
  story: [
    "Kanyakumari Public School began in 1980 with a simple promise: to give the children of Kanyakumari a quality English-medium education close to home.",
    "Known fondly as \"Kaypeeyes\", the school has grown from those early classrooms into a full ICSE and ISC school, teaching children from Nursery all the way to Grade 12.",
    "Generations of families in Kottaram and the villages around Kanyakumari have walked through our gates, and many of our former students now send their own children here.",
  ],
  vision:
    "To nurture confident, kind and capable young people who carry the light of learning from the land's end to the wider world.",
  mission: [
    "Offer a strong ICSE and ISC education in a caring environment",
    "Help every child discover and grow their talents in studies, sports and the arts",
    "Build values of honesty, respect and service",
    "Work hand in hand with parents for every child's progress",
  ],
  // Draft text. Replace with the principal's own words before going live. [TO CONFIRM]
  principalMessage: {
    tbc: true,
    text: [
      "Welcome to Kanyakumari Public School. For more than four decades our school has been a place where children are known, cared for and encouraged to do their best.",
      "We believe that good education joins knowledge with character. Our teachers work alongside parents so that every child grows in confidence, curiosity and kindness.",
      "We warmly invite you to visit our campus and see our school family at work.",
    ],
  },
  management: { value: "Details of the school management and trust", tbc: true } as Confirmable<string>, // [TO CONFIRM]
  milestones: [
    { year: "1980", text: "Kanyakumari Public School is founded." },
    { year: "ICSE", text: "Students take the ICSE examination in Grade 10." },
    { year: "ISC", text: "Higher secondary (Grades 11–12) with the ISC examination." },
    { year: "Today", text: "45+ years of serving Kanyakumari's families." },
  ],
};

/* ── Notices, news & events ────────────────────────────────────────────── */
// Sample items to show the layout. Replace with real notices and dates. [TO CONFIRM]
export const notices: { title: string; date: string; tag: string; tbc?: boolean }[] = [
  { title: `Admissions open for ${school.admissionsYear}`, date: "Now open", tag: "Admissions", tbc: true },
  { title: "Office timings: Monday to Saturday, 8:30 AM to 5:30 PM", date: "Office", tag: "Info" },
  { title: "Parent–teacher meeting schedule will be shared soon", date: "Coming soon", tag: "Parents", tbc: true },
  { title: "Annual Day preparations are on", date: "Coming soon", tag: "Events", tbc: true },
];

export type EventCategory = "Events" | "Sports" | "Annual Day" | "Campus";

export const events: { title: string; date: string; category: EventCategory; text: string; tbc?: boolean; photo: PhotoKey }[] = [
  { title: "Annual Day celebration", photo: "dance-stage", date: "Date to be announced", category: "Annual Day", text: "Our students take the stage with music, dance and drama for families and guests.", tbc: true },
  { title: "Sports Day", photo: "yoga-drill", date: "Date to be announced", category: "Sports", text: "Track events, house competitions, drills and prize distribution.", tbc: true },
  { title: "Science exhibition", photo: "science-lab", date: "Date to be announced", category: "Events", text: "Young scientists show their models and experiments.", tbc: true },
  { title: "Independence Day", photo: "students-waving", date: "15 August", category: "Events", text: "Flag hoisting, patriotic songs and speeches on campus." },
  { title: "Republic Day", photo: "medals", date: "26 January", category: "Events", text: "Flag hoisting and a special assembly." },
  { title: "Children's Day", photo: "hands-on-craft", date: "14 November", category: "Campus", text: "A day of fun and special programmes by our teachers." },
];

/* ── Gallery ───────────────────────────────────────────────────────────── */
// Representative stock photos (Unsplash License), not photos of this school.
// Replace with the school's own photos when available. [TO CONFIRM]
export type GalleryItem = {
  id: number;
  title: string;
  category: EventCategory;
  photo: PhotoKey;
  tall?: boolean;
};

export const gallery: GalleryItem[] = [
  { id: 1, title: "On stage", category: "Annual Day", photo: "dance-stage" },
  { id: 2, title: "Friends at school", category: "Campus", photo: "students-waving", tall: true },
  { id: 3, title: "Science in action", category: "Events", photo: "science-lab" },
  { id: 4, title: "Morning yoga and drill", category: "Sports", photo: "yoga-drill" },
  { id: 5, title: "Classical dance", category: "Annual Day", photo: "classical-dancer", tall: true },
  { id: 6, title: "Sunrise at Kanyakumari", category: "Campus", photo: "kanyakumari-sunrise" },
  { id: 7, title: "Medal winners", category: "Sports", photo: "medals" },
  { id: 8, title: "At the blackboard", category: "Campus", photo: "blackboard", tall: true },
  { id: 9, title: "Computer class", category: "Events", photo: "computer-lab" },
  { id: 10, title: "Cricket after class", category: "Sports", photo: "cricket" },
  { id: 11, title: "Quiet reading time", category: "Campus", photo: "library", tall: true },
  { id: 12, title: "Hands-on learning", category: "Events", photo: "hands-on-craft" },
  { id: 13, title: "In the classroom", category: "Campus", photo: "classroom" },
  { id: 14, title: "Writing practice", category: "Campus", photo: "writing-practice" },
];

/* ── Testimonials ──────────────────────────────────────────────────────── */
// Add only real quotes from parents or alumni, with their permission. [TO CONFIRM]
export const testimonials: { quote: string; name: string; role: string }[] = [];

/* ── FAQ (also used for search engines) ───────────────────────────────── */
export const faqs = [
  { q: "Which board does Kanyakumari Public School follow?", a: "The school follows CISCE: the ICSE up to Grade 10 and the ISC for Grades 11 and 12, in English medium." },
  { q: "Which classes are available?", a: "Classes run from Nursery to Grade 12." },
  { q: "Where is the school?", a: "Karuniapuram, Kottaram East, Kanyakumari, Tamil Nadu 629702." },
  { q: "When is the school office open?", a: "Monday to Saturday, 8:30 AM to 5:30 PM." },
  { q: "How do I apply for admission?", a: "Call 04652 270 287 or +91 97917 88851, visit the school office, or send the enquiry form on this website." },
];

export const showTbc = process.env.NEXT_PUBLIC_SHOW_TBC !== "false";
