# Kanyakumari Public School website

A modern, animated website for **Kanyakumari Public School ("Kaypeeyes")**, Karuniapuram, Kottaram East, Kanyakumari 629702. ICSE / ISC (CISCE), Nursery to Grade 12, since 1980.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS 4**, **Framer Motion** and shadcn-style components (`class-variance-authority`, `tailwind-merge`, `lucide-react`).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npx serve out      # preview the static export
```

Node.js 18.18 or newer (20+ recommended).

## Pages

| Route | What is on it |
| --- | --- |
| `/` | 3D hero, kinetic headline, marquee, about, bento "Why choose us", academics tabs, Nursery→12 scroll journey, facilities, counters, events + gallery, parent voices, notice board, admission CTA, contact + map + enquiry form |
| `/about` | History since 1980, vision & mission, principal's message, management |
| `/academics` | Early years, primary, middle, ICSE, ISC, teaching approach |
| `/facilities` | Classrooms, labs, library, sports, arts, transport, safety |
| `/admissions` | Animated 5-step timeline, eligibility, documents, enquiry form |
| `/gallery` | Filterable masonry gallery with lightbox (swipe, arrows, Esc) |
| `/news-events` | Filterable events + notice board |
| `/contact` | Click-to-call, email, Google Map, enquiry form, FAQ |

SEO: per-page titles and descriptions, Open Graph image (`/opengraph-image`), schema.org `School` + `FAQPage` JSON-LD, `sitemap.xml`, `robots.txt`.

## Editing content

**All text, numbers, notices, events and gallery items live in one file: `src/data/school.ts`.**

### Things to confirm with the school before going live

Confirmed by the school: phone 04652 270 287, mobile and WhatsApp +91 97917 88851, email kanyakumaripublicschool80@gmail.com.

Items marked `tbc: true` or `// [TO CONFIRM]` came from listing sites or are drafts. On the website they show a small **amber dot**. To hide the dots, set `NEXT_PUBLIC_SHOW_TBC=false`.

- Principal's name (Mrs. Karuna David) and the principal's message (draft text)
- Facebook page link (currently a Facebook search link)
- Exact map pin, website domain (`siteUrl` or `NEXT_PUBLIC_SITE_URL`)
- ISC streams offered, age rules for Nursery/LKG/UKG, documents list
- Labs, computer lab, transport and safety details
- Students, teachers and results numbers (left `null`, so they are hidden until filled)
- Real notices, event dates, parent testimonials (testimonials are empty on purpose: add real quotes only)
- Management / trust details

### Photos

The site uses free stock photos of school life in India from Unsplash ([Unsplash License](https://unsplash.com/license): free for commercial use, no permission needed). **They are representative photos, not photos of Kanyakumari Public School**, so captions stay generic.

- The photo list is `scripts/photos.json`. The workflow `.github/workflows/fetch-photos.yml` downloads each one as WebP (`name.webp` ~1600px wide and `name-sm.webp` ~760px) into `public/photos/`, commits them and starts the Pages deploy. It runs when `scripts/photos.json` changes, or from the Actions tab.
- Alt text and sizes are in `src/data/photos.ts`. Pages pick photos by name in `src/data/school.ts` (`photo:` on academics levels, facilities, events and gallery items).
- To use the school's own photos: save them over the files in `public/photos/` with the same names (WebP or JPG renamed paths), or add new names to `src/data/photos.ts`.

| Name | Source |
| --- | --- |
| `kanyakumari-sunrise` | https://unsplash.com/photos/dtMxmra_jao |
| `students-waving` | https://unsplash.com/photos/j9jZSqfH5YI |
| `classroom` | https://unsplash.com/photos/I4lLt9g8i3k |
| `writing-practice` | https://unsplash.com/photos/TcKmus54ij0 |
| `blackboard` | https://unsplash.com/photos/NsPDiPFTp4c |
| `science-lab` | https://unsplash.com/photos/v7ZYNP7X0a0 |
| `computer-lab` | https://unsplash.com/photos/ereEoYDIl20 |
| `library` | https://unsplash.com/photos/YhfxJpa_Ch0 |
| `cricket` | https://unsplash.com/photos/gywHscPZwMM |
| `yoga-drill` | https://unsplash.com/photos/utyOEK4GwDM |
| `medals` | https://unsplash.com/photos/GAXi5NV-QE4 |
| `dance-stage` | https://unsplash.com/photos/r8QbBMYPu_o |
| `classical-dancer` | https://unsplash.com/photos/C0jaPl8LwNY |
| `hands-on-craft` | https://unsplash.com/photos/XXO80UT3yfc |

### Enquiry form

The form validates instantly and shows a success tick. There is no server yet: after submitting, parents send the enquiry by WhatsApp (once a number is set), email or a phone call. Connect it to an API route, Google Sheet or form service later.

## Motion and accessibility

- Animations use transform and opacity only, 200–700 ms ease-out.
- `prefers-reduced-motion` is respected (Framer Motion `reducedMotion="user"` plus a CSS fallback).
- Keyboard-friendly menu, gallery lightbox and tabs; skip link; focus rings.

## Deploy

The site is a static export (`output: "export"`): `npm run build` writes plain HTML/CSS/JS to `out/`.

- **GitHub Pages:** `.github/workflows/deploy-pages.yml` builds and deploys on every push to `main`, served at https://sureshbjra.github.io/Kanyakumari-Public-School/ (repo Settings > Pages > Source must be "GitHub Actions").
- **Own domain later:** build without `NEXT_PUBLIC_BASE_PATH`, set `NEXT_PUBLIC_SITE_URL` to the domain, and upload `out/` to any static host.

Preview the export locally with `npx serve out`.
