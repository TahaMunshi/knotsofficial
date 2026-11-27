export const BRAND = {
  name: 'Knots Official',
  tagline: 'Handcrafted Bridal Couture',
  headline: 'Every thread tells a story',
  subheadline:
    'Bandhani, chikankari and antique zardozi — tied and embroidered by hand. Made to your measure, in your colours.',
  whatsapp: '923342162555',
  instagram: 'knotsbysam_riya_official',
  defaultMessage:
    "Hi Knots Official — I'd love to book a private bridal consultation.",
  quote: '“She wore her grandmother’s odhani. We simply learned to tie it again.”',
  founders: 'Sam & Riya, Founders',
  leadTime: '90 Days Made-to-Measure',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || BRAND.defaultMessage);
  return `https://wa.me/${BRAND.whatsapp}?text=${text}`;
}

export function getInstagramUrl(): string {
  return `https://www.instagram.com/${BRAND.instagram}/`;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  kicker: string;
  title: string;
  subtitle: string;
  featuredLookIndex: number;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'sindoor-campaign',
    src: '/media/hero-1.png',
    alt: 'South Asian bride in scarlet silk bridal lehenga with dense antique gold zardozi in a heritage courtyard',
    kicker: 'Bridal Couture · Autumn / Winter',
    title: 'Every thread tells a story',
    subtitle:
      'Scarlet handloom silk encrusted with antique dabka zardozi, crafted over 90 days to one bride’s measure.',
    featuredLookIndex: 0,
  },
  {
    id: 'gharchola-heritage',
    src: '/media/hero-2.png',
    alt: 'Bride in vermilion and marigold hand-tied bandhani gharchola saree with woven gold zari checks',
    kicker: '40,000+ Hand-Tied Knots',
    title: 'Woven in living memory',
    subtitle:
      'Authentic vermilion gharchola checks and microscopic bandhej tied knot by knot by master artisans.',
    featuredLookIndex: 1,
  },
  {
    id: 'midnight-veil',
    src: '/media/hero-3.png',
    alt: 'Couture model in midnight velvet ensemble with trailing antique gold zardozi veil',
    kicker: 'Nocturne Zardozi',
    title: 'Heirlooms after dusk',
    subtitle:
      'Midnight velvet and burnished gold threadwork designed to move like liquid light.',
    featuredLookIndex: 4,
  },
];

export type LookCategory = 'All' | 'Bridal' | 'Bandhani' | 'Chikankari' | 'Zardozi';

export interface CoutureLook {
  id: string;
  name: string;
  type: string;
  category: Exclude<LookCategory, 'All'>;
  tag: string;
  lookImage: string;
  macroImage: string;
  alt: string;
  macroAlt: string;
  colorway: string;
  fabric: string;
  craftSpec: string;
  timeline: string;
  story: string;
}

export const COUTURE_LOOKS: CoutureLook[] = [
  {
    id: 'sindoor',
    name: 'Sindoor',
    type: 'Bridal Lehenga',
    category: 'Bridal',
    tag: 'Signature Bridal',
    lookImage: '/media/look-sindoor.png',
    macroImage: '/media/craft-zardozi-macro.png',
    alt: 'Sindoor — scarlet bridal lehenga with antique gold zardozi embroidery',
    macroAlt: 'Macro detail of antique gold dabka zardozi on scarlet silk',
    colorway: 'Crimson Sindoor & Antique Gold',
    fabric: 'Pure Mulberry Handloom Silk & Organza',
    craftSpec: '320+ hours of hand-worked dabka, naqshi & pearl zardozi',
    timeline: '90 Days · Custom Fitted',
    story:
      'Our flagship bridal silhouette. Every floral motif is drafted to your height and proportions so the border falls unbroken across the flare.',
  },
  {
    id: 'haldi',
    name: 'Haldi',
    type: 'Gharchola Saree',
    category: 'Bandhani',
    tag: 'Heritage Weave',
    lookImage: '/media/look-haldi.png',
    macroImage: '/media/craft-bandhani-macro.png',
    alt: 'Haldi — vermilion and marigold gharchola saree with gold zari checks',
    macroAlt: 'Macro detail of hand-tied bandhani knots and gold zari grid',
    colorway: 'Vermilion, Marigold & Burnished Zari',
    fabric: 'Gajji Silk with Real Zari Checks',
    craftSpec: '40,000+ hand-tied bandhani knots inside woven checks',
    timeline: '75 Days · Bespoke Drape',
    story:
      'Rooted in ceremonial blessing—each check is hand-tied before immersion in natural madder and turmeric dyes.',
  },
  {
    id: 'roshni',
    name: 'Roshni',
    type: 'Chikankari Kurta Set',
    category: 'Chikankari',
    tag: 'Atelier Edit',
    lookImage: '/media/look-roshni.png',
    macroImage: '/media/craft-chikankari-macro.png',
    alt: 'Roshni — ivory chikankari embroidery on deep plum muslin',
    macroAlt: 'Macro detail of ivory chikankari shadow work on plum muslin',
    colorway: 'Deep Plum & Ivory Thread',
    fabric: 'Hand-spun Mulmul & Silk Organza',
    craftSpec: 'Fine Lucknowi shadow-work (bakhiya) & subtle mukesh',
    timeline: '45 Days · Made to Measure',
    story:
      'Whisper-light muslin washed three times before the first stitch, letting the ivory floral jaal float softly over plum.',
  },
  {
    id: 'bandhej',
    name: 'Bandhej',
    type: 'Heirloom Odhani',
    category: 'Bandhani',
    tag: 'Collector Piece',
    lookImage: '/media/look-bandhej.png',
    macroImage: '/media/fabric-bandhej.png',
    alt: 'Bandhej — deep madder red bandhani silk odhani with gold zari pallu',
    macroAlt: 'Close-up of deep red bandhani silk with gold zari border',
    colorway: 'Madder Red & Saffron',
    fabric: 'Pure Crepe-de-Chine Silk',
    craftSpec: 'Dense shikari bandhani & hand-beaten zari pallu',
    timeline: '60 Days · Custom Dye',
    story:
      'Inspired by an heirloom grandmother’s odhani—designed to drape over an ivory bridal silhouette or stand alone as a keepsake.',
  },
  {
    id: 'raat',
    name: 'Raat',
    type: 'Zardozi Veil Ensemble',
    category: 'Zardozi',
    tag: 'New Season',
    lookImage: '/media/look-raat.png',
    macroImage: '/media/fabric-zardozi.png',
    alt: 'Raat — midnight velvet ensemble with antique gold zardozi veil',
    macroAlt: 'Close-up of antique gold zardozi on midnight velvet',
    colorway: 'Midnight Obsidian & Aged Gold',
    fabric: 'Micro-Silk Velvet & Tissue Veil',
    craftSpec: 'Heavy scalloped zardozi border & seed-pearl scattering',
    timeline: '90 Days · Reception Couture',
    story:
      'Built for candlelit evening receptions. The velvet absorbs light while the burnished gold veil catches every movement.',
  },
  {
    id: 'nazar',
    name: 'Nazar',
    type: 'Leheriya Silk Drape',
    category: 'Bandhani',
    tag: 'Limited Dye',
    lookImage: '/media/look-nazar.png',
    macroImage: '/media/fabric-leheriya.png',
    alt: 'Nazar — peacock teal and indigo hand-dyed leheriya georgette saree',
    macroAlt: 'Close-up of teal and indigo leheriya tie-dye silk',
    colorway: 'Peacock Teal & Deep Indigo',
    fabric: 'Pure Viscose Georgette & Gota Patti',
    craftSpec: 'Diagonal resist-dyed waves finished with antique gota',
    timeline: '40 Days · Custom Length',
    story:
      'Fluid diagonal waves rolled and bound by hand to mimic monsoon ripples, edged with delicate antique gold gota.',
  },
];

export interface BentoPillar {
  id: string;
  title: string;
  subtitle: string;
  category: LookCategory;
  image: string;
  spanClass: string;
  lookIndex: number;
}

export const BENTO_PILLARS: BentoPillar[] = [
  {
    id: 'bridal-lehengas',
    title: 'Bridal Lehengas',
    subtitle: 'Architectural flares encrusted with antique dabka & zardozi.',
    category: 'Bridal',
    image: '/media/craft-zardozi-macro.png',
    spanClass: 'md:col-span-7',
    lookIndex: 0,
  },
  {
    id: 'bandhani-gharchola',
    title: 'Bandhani & Gharchola',
    subtitle: 'Up to 40,000 hand-tied knots per weave.',
    category: 'Bandhani',
    image: '/media/craft-bandhani-macro.png',
    spanClass: 'md:col-span-5',
    lookIndex: 1,
  },
  {
    id: 'chikankari-edit',
    title: 'Chikankari Edit',
    subtitle: 'Shadow-work embroidery on featherlight muslin.',
    category: 'Chikankari',
    image: '/media/craft-chikankari-macro.png',
    spanClass: 'md:col-span-5',
    lookIndex: 2,
  },
  {
    id: 'zardozi-veils',
    title: 'Zardozi Veils & Odhani',
    subtitle: 'Heirloom drapes tailored for reception & nikah.',
    category: 'Zardozi',
    image: '/media/fabric-zardozi.png',
    spanClass: 'md:col-span-7',
    lookIndex: 4,
  },
];

export const ATELIER_STEPS = [
  {
    num: '01',
    title: 'Handloom Cloth',
    detail:
      'Pure mulberry silk, gajji, and muslin washed three times to settle the grain before a single pattern is chalked.',
  },
  {
    num: '02',
    title: 'Tied & Embroidered',
    detail:
      'Up to 40,000 bandhani knots are tied by hand, dyed in small vats, and stretched on wooden adda frames for zardozi.',
  },
  {
    num: '03',
    title: 'Fitted to You',
    detail:
      'Two private fittings at our studio across a 90-day crafting window—finished, pressed, and packed as an heirloom.',
  },
];
