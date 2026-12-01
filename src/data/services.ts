export type Service = {
  slug: string;
  no: string;
  name: string;
  short: string;
  lede: string;
  body: string;
  includes: string[];
  images: string[]; // work ids
  formValue: string;
};

export const services: Service[] = [
  {
    slug: "backdrops",
    no: "01",
    name: "Event Backdrops",
    short: "Backdrops",
    lede: "The frame for every photograph of the day.",
    body: "Ribbed arches, shimmer walls, panels and plinths composed into a focal point that sets the tone the moment guests walk in — and becomes the backdrop to every photo that follows.",
    includes: ["Ribbed & fluted arches", "Shimmer and sequin walls", "Plinths and cake stands", "Personalised signage", "Layered panel compositions"],
    images: ["noir-backdrop", "noir-cake", "sage-garland"],
    formValue: "Backdrops",
  },
  {
    slug: "balloons",
    no: "02",
    name: "Premium Balloon Styling",
    short: "Balloon Installations",
    lede: "Sculpted, organic, never ordinary.",
    body: "Organic garlands built by hand in considered palettes — chrome and onyx, sage and gold, blush and rose — with varied sizes that give every installation movement and depth.",
    includes: ["Organic balloon garlands", "Chrome, matte & pastel finishes", "Statement oversized balloons", "Colour-matched to your theme", "Floor and arch clusters"],
    images: ["blush-bow", "noir-yellow", "noir-room"],
    formValue: "Balloon installations",
  },
  {
    slug: "florals",
    no: "03",
    name: "Real-Touch Florals",
    short: "Real-Touch Florals",
    lede: "Blooms that look freshly cut, all day long.",
    body: "Lifelike real-touch roses, hydrangeas, orchids and dried textures arranged into cascades, centrepieces and arch accents — they hold their shape from setup to the very last photo.",
    includes: ["Arch and backdrop cascades", "Table centrepieces", "Plinth and floor arrangements", "Pampas and dried accents", "Palette-matched bloom selection"],
    images: ["ivory-drape", "sage-bow", "noir-centrepiece"],
    formValue: "Real-touch florals",
  },
  {
    slug: "draping",
    no: "04",
    name: "Elegant Draping",
    short: "Event Draping",
    lede: "Soft movement that changes a whole room.",
    body: "Flowing fabric, swagged arches and oversized sculptural bows that bring softness and drama — the finishing gesture that turns a setting into a scene.",
    includes: ["Arch swags and drapes", "Oversized sculptural bows", "Table and cake drapes", "Fabric cascades", "Colour-matched fabrics"],
    images: ["sage-arch", "ivory-drape", "blush-bow"],
    formValue: "Draping",
  },
  {
    slug: "custom",
    no: "05",
    name: "Custom Celebration Styling",
    short: "Custom Styling",
    lede: "Your story, styled from the first sketch to the last detail.",
    body: "Bring an idea, a colour, a mood — or just a date. We design a complete look that brings backdrops, balloons, florals, draping and tablescapes together into one cohesive celebration.",
    includes: ["Complete concept & palette", "Tablescapes and dining settings", "Neon and personalised signage", "Cake table styling", "Every element working as one"],
    images: ["noir-tablescape", "noir-afterdark", "sage-garland"],
    formValue: "Complete styling",
  },
];
