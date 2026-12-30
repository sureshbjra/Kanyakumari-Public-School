/**
 * Stock photos used across the site.
 *
 * These are free photos from Unsplash (Unsplash License: free for commercial
 * use, no permission needed). They show school life in India in general; they
 * are NOT photos of Kanyakumari Public School. Replace them with the school's
 * own photos when available: drop files into /public/photos with the same
 * names (name.webp at ~1600px wide, name-sm.webp at ~760px), or change the
 * entries below.
 *
 * The files are downloaded by .github/workflows/fetch-photos.yml from the
 * list in scripts/photos.json.
 */
export const photos = {
  "kanyakumari-sunrise": {
    alt: "Sunrise over the sea at Kanyakumari, with the Vivekananda Rock Memorial and the Thiruvalluvar Statue in silhouette",
    w: 1600, h: 901, unsplash: "dtMxmra_jao",
  },
  "students-waving": {
    alt: "A group of smiling schoolboys in light blue uniforms waving at the camera",
    w: 1600, h: 1067, unsplash: "j9jZSqfH5YI",
  },
  classroom: {
    alt: "Senior students in uniform at their desks while a teacher guides the class",
    w: 1600, h: 1068, unsplash: "I4lLt9g8i3k",
  },
  "writing-practice": {
    alt: "Two young schoolgirls in checked uniforms writing in their notebooks",
    w: 1600, h: 900, unsplash: "TcKmus54ij0",
  },
  blackboard: {
    alt: "A schoolgirl in a white uniform writing on the blackboard",
    w: 1600, h: 1067, unsplash: "NsPDiPFTp4c",
  },
  "science-lab": {
    alt: "A child in a lab coat holding up a test tube during a science experiment",
    w: 1600, h: 900, unsplash: "v7ZYNP7X0a0",
  },
  "computer-lab": {
    alt: "A teacher pointing at a computer screen as students work in a computer lab",
    w: 1600, h: 1067, unsplash: "ereEoYDIl20",
  },
  library: {
    alt: "A student reading a book at a wooden table in front of library shelves",
    w: 1600, h: 1200, unsplash: "YhfxJpa_Ch0",
  },
  cricket: {
    alt: "Children jumping and cheering with a cricket bat against an orange sunset",
    w: 1600, h: 900, unsplash: "gywHscPZwMM",
  },
  "yoga-drill": {
    alt: "Students in sports uniforms doing yoga stretches on mats on the school ground",
    w: 1600, h: 1064, unsplash: "utyOEK4GwDM",
  },
  medals: {
    alt: "Cheering students in red sports shirts, one wearing medals",
    w: 1600, h: 1067, unsplash: "GAXi5NV-QE4",
  },
  "dance-stage": {
    alt: "Classical dancers in colourful costumes performing on stage",
    w: 1600, h: 900, unsplash: "r8QbBMYPu_o",
  },
  "classical-dancer": {
    alt: "A young Bharatanatyam dancer in traditional costume striking a pose",
    w: 1600, h: 1067, unsplash: "C0jaPl8LwNY",
  },
  "hands-on-craft": {
    alt: "A colourful lacing board, a hands-on learning activity for young children",
    w: 1600, h: 1067, unsplash: "XXO80UT3yfc",
  },
} as const;

export type PhotoKey = keyof typeof photos;
