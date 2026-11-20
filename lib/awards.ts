/**
 * Awards & Recognition — all content for /awards-and-recognition lives here.
 *
 * PHOTOS: copy your files into  public/images/awards/  using the same names as below
 * (IMG_5908, DSC01368, …). If your files are .jpeg / .png, change IMG_EXT once.
 */
export const IMG_EXT = ".jpeg";
const DIR = "/images/awards/";
export const img = (name: string) => `${DIR}${name}${IMG_EXT}`;

export type Award = {
  file: string;
  title: string;
  /** Organisation that presented it */
  by?: string;
  /** Who / what it was awarded to */
  to?: string;
  year?: string;
  note?: string;
};

/** Trophies, plaques and certificates. Edit titles / years / notes freely. */
export const AWARDS: Award[] = [
  {
    file: "IMG_5917",
    title: "Global Women Inspiration Award",
    by: "Global Women Inspiration Awards",
    to: "Mrs. C. Aruna Pradeep, Secretary — Women Changemaker in Social Impact",
    year: "2025",
    note: "Presented on 20th September 2025.",
  },
  {
    file: "IMG_5908",
    title: "Most Inspirational School of the Year",
    by: "Hybiz TV Education Excellence Awards",
    to: "Sri Satya Sai Vidya Mandir",
    year: "2024",
  },
  {
    file: "IMG_5911",
    title: "Champions of Change",
    to: "Sai Seva Sangh",
  },
  {
    file: "IMG_5913",
    title: "Certificate of Excellence",
    by: "Round Table India",
    to: "Sai Seva Sangh",
  },
];

export type Moment = { file: string; caption: string };

/** Photos from the award ceremony. Edit captions to name the event / people. */
export const MOMENTS: Moment[] = [
  { file: "DSC01368", caption: "Receiving the award on stage" },
  { file: "DSC01373", caption: "Receiving the award on stage" },
  { file: "DSC01377", caption: "Receiving the award on stage" },
  { file: "DSC01382", caption: "Receiving the award on stage" },
  { file: "DSC01389", caption: "Receiving the award on stage" },
  { file: "DSC01394", caption: "Our student receiving a certificate" },
  { file: "DSC01401", caption: "Our student receiving a certificate" },
  { file: "DSC01407", caption: "Our student receiving a certificate" },
];