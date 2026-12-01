/**
 * PORTFOLIO — real Events by Dunia work.
 * To add a photo: drop a .webp (≈1800px) and a "-sm.webp" (≈900px)
 * into /public/images/work and add an entry below.
 * Set `placeholder: true` for any temporary image so it is
 * labelled on the site and never presented as client work.
 */

export type Category =
  | "Balloon Styling"
  | "Event Backdrops"
  | "Floral Styling"
  | "Draping"
  | "Complete Celebrations";

export const categories: Category[] = [
  "Balloon Styling",
  "Event Backdrops",
  "Floral Styling",
  "Draping",
  "Complete Celebrations",
];

export type Work = {
  id: string;
  /** file name without extension in /public/images/work */
  file: string;
  w: number;
  h: number;
  title: string;
  palette: string;
  alt: string;
  categories: Category[];
  video?: string;
  poster?: string;
  placeholder?: boolean;
};

export const img = (file: string, size: "lg" | "sm" = "lg") =>
  `/images/work/${file}${size === "sm" ? "-sm" : ""}.webp`;

export const works: Work[] = [
  {
    id: "noir-backdrop",
    file: "noir-disco-backdrop",
    w: 1384,
    h: 870,
    title: "Noir Disco Birthday",
    palette: "Onyx · Chrome · Mirror",
    alt: "Silver sequin shimmer wall framed by black ribbed arches, an organic black and chrome balloon garland, fluted plinths and mirror disco balls",
    categories: ["Event Backdrops", "Balloon Styling", "Complete Celebrations"],
  },
  {
    id: "sage-bow",
    file: "sage-bow-florals",
    w: 1000,
    h: 1350,
    title: "Sage & Ivory Celebration",
    palette: "Sage · Ivory · Gold",
    alt: "Oversized sage fabric bow with flowing drape over a white ribbed arch, beside a lush arrangement of ivory roses, orchids and sage blooms",
    categories: ["Draping", "Floral Styling", "Complete Celebrations"],
  },
  {
    id: "noir-centrepiece",
    file: "noir-disco-centrepiece",
    w: 1360,
    h: 1284,
    title: "Mirror Ball Tablescape",
    palette: "Onyx · Chrome · Ivory",
    alt: "A large mirror disco ball centrepiece nestled in ivory hydrangeas and mini disco balls on a sequin runner, with the balloon backdrop behind",
    categories: ["Floral Styling", "Complete Celebrations"],
  },
  {
    id: "ivory-drape",
    file: "ivory-drape-florals",
    w: 994,
    h: 1474,
    title: "Ivory Drape & Cocoa Florals",
    palette: "Ivory · Cocoa · Blush",
    alt: "White ribbed arch softly draped in ivory fabric, with cascading cocoa, blush and burgundy real-touch florals, pampas and a white shell chair",
    categories: ["Draping", "Floral Styling", "Event Backdrops"],
  },
  {
    id: "blush-bow",
    file: "blush-bow-balloons",
    w: 1354,
    h: 1474,
    title: "Blush Bow Celebration",
    palette: "Blush · Rose Gold · Ivory",
    alt: "White ribbed arches with a blush and rose-gold balloon garland, a velvet bow with long drape, a bow-tied cake and a cascade of dusty pink roses",
    categories: ["Balloon Styling", "Draping", "Floral Styling", "Complete Celebrations"],
    video: "/video/blush-bow.mp4",
    poster: "/video/blush-bow-poster.jpg",
  },
  {
    id: "noir-afterdark",
    file: "noir-disco-afterdark",
    w: 1326,
    h: 1444,
    title: "Noir Disco — After Dark",
    palette: "Onyx · Chrome · Violet light",
    alt: "The sequin wall glowing violet after dark with a neon Happy Birthday sign, a black cake topped with disco balls and a styled table",
    categories: ["Event Backdrops", "Complete Celebrations"],
    video: "/video/noir-disco.mp4",
    poster: "/video/noir-disco-poster.jpg",
  },
  {
    id: "sage-garland",
    file: "sage-balloon-garland",
    w: 1006,
    h: 1454,
    title: "Sage & Gold Welcome",
    palette: "Sage · Gold · White",
    alt: "Sage and chrome-gold balloon garland over layered sage and white arches, with a styled favour table and an oversized teddy bear",
    categories: ["Balloon Styling", "Event Backdrops"],
  },
  {
    id: "noir-cake",
    file: "noir-disco-cake",
    w: 1364,
    h: 1374,
    title: "Shimmer Wall Cake Moment",
    palette: "Onyx · Silver leaf",
    alt: "Black cake with silver leaf and mini disco balls on a fluted plinth in front of a silver sequin wall and a neon sign",
    categories: ["Event Backdrops"],
  },
  {
    id: "sage-arch",
    file: "sage-arch-bow",
    w: 1010,
    h: 1450,
    title: "Ribbed Arch & Bow",
    palette: "Sage · White · Gold acrylic",
    alt: "White concentric ribbed arch with a gold acrylic name sign, an oversized sage bow and fabric drape cascading over a favour table",
    categories: ["Draping", "Event Backdrops"],
  },
  {
    id: "noir-tablescape",
    file: "noir-disco-tablescape",
    w: 1336,
    h: 1324,
    title: "Noir Dinner Setting",
    palette: "Onyx · Chrome · Crystal",
    alt: "Black and silver tablescape with sequin runner, crystal glassware, mirror balls and ivory blooms in front of the full balloon backdrop",
    categories: ["Complete Celebrations", "Floral Styling"],
  },
  {
    id: "noir-yellow",
    file: "noir-yellow-backdrop",
    w: 1358,
    h: 1184,
    title: "Sunbeam & Onyx Birthday",
    palette: "Onyx · Sunbeam · White",
    alt: "Black ribbed arch and bright yellow panel with a black, yellow and braided white balloon garland and black fluted plinths",
    categories: ["Balloon Styling", "Event Backdrops"],
  },
  {
    id: "noir-room",
    file: "noir-disco-room",
    w: 1328,
    h: 1190,
    title: "Noir Disco — The Full Room",
    palette: "Onyx · Chrome · Mirror",
    alt: "Wide view of the full noir disco installation: sequin wall, black ribbed arches, balloon garlands, plinths and the dining table in front",
    categories: ["Complete Celebrations", "Balloon Styling"],
  },
];

export const byId = (id: string) => works.find((w) => w.id === id)!;
