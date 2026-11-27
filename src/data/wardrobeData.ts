import royalRoseCanopyImg from '../assets/images/royal_rose_canopy_1795783563782.jpg';
import mehendiPistaCanopyImg from '../assets/images/mehendi_pista_canopy_1795783565603.jpg';
import haldiMarigoldCanopyImg from '../assets/images/haldi_marigold_canopy_1795783565549.jpg';
import weddingMandapCanopyImg from '../assets/images/wedding_mandap_canopy_1795783565040.jpg';

import openingRadhaKrishnaImg from '../assets/images/opening_radha_krishna_1795789726689.jpg';
import introCoupleImg from '../assets/images/intro_couple_1795789726282.jpg';
import mehendiCoupleImg from '../assets/images/mehendi_couple_1795789726834.jpg';
import haldiCoupleImg from '../assets/images/haldi_couple_1795789726408.jpg';
import sangeetCoupleImg from '../assets/images/sangeet_couple_1795789727084.jpg';
import weddingCoupleImg from '../assets/images/wedding_couple_1795789726726.jpg';
import royalWardrobeRoomImg from '../assets/images/royal_wardrobe_room_1795789725805.jpg';
import finalCoupleImg from '../assets/images/final_couple_1795789725860.jpg';

export type WardrobeLookKey = 'mehendi' | 'haldi' | 'sangeet' | 'wedding';

export type ChamberId =
  | 'opening-chamber'
  | 'intro-chamber'
  | 'mehendi-chamber'
  | 'haldi-chamber'
  | 'sangeet-chamber'
  | 'wedding-chamber'
  | 'wardrobe-chamber'
  | 'final-chamber';

export interface ChamberMeta {
  id: ChamberId;
  label: string;
}

export type FloralThemeKey = 'royal' | 'mehendi' | 'haldi' | 'sangeet' | 'wedding' | 'finale';

export const FLORAL_CANOPY_IMAGES: Record<FloralThemeKey, { url: string; alt: string }> = {
  royal: {
    url: royalRoseCanopyImg,
    alt: 'Grand floral canopy of blush, dusty pink, ivory, and champagne roses with cascading jasmine strings',
  },
  mehendi: {
    url: mehendiPistaCanopyImg,
    alt: 'Lush Mehendi canopy with pista-green foliage, ferns, ivory roses, and delicate jasmine strings',
  },
  haldi: {
    url: haldiMarigoldCanopyImg,
    alt: 'Vibrant Haldi marigold toran canopy with yellow and ivory marigolds, mango leaves, and brass bells',
  },
  sangeet: {
    url: royalRoseCanopyImg,
    alt: 'Champagne and dusty pink rose canopy with cascading garlands and golden details',
  },
  wedding: {
    url: weddingMandapCanopyImg,
    alt: 'Grand royal wedding mandap canopy with blush, deep wine, and ivory roses, jasmine garlands, and temple bells',
  },
  finale: {
    url: weddingMandapCanopyImg,
    alt: 'Romantic finale canopy with cascading roses, jasmine garlands, and warm golden bells',
  },
};

export interface CeremonyChamberData {
  id: Exclude<ChamberId, 'opening-chamber' | 'intro-chamber' | 'wardrobe-chamber' | 'final-chamber'>;
  lookKey: WardrobeLookKey;
  floralTheme: FloralThemeKey;
  title: string;
  dateLabel?: string;
  quote: string;
  dressCode: string;
  etiquetteNote?: string;
  imageUrl: string;
  imageAlt: string;
  iconType: 'spa' | 'sun' | 'music' | 'heart';
  hasFloralCorners?: boolean;
  brightGoldFrame?: boolean;
}

export interface WardrobeLook {
  key: WardrobeLookKey;
  floralTheme: FloralThemeKey;
  tabLabel: string;
  img: string;
  title: string;
  sub: string;
  bride: string;
  groom: string;
  guest: string;
  swatches: { name: string; hex: string }[];
}

export const OPENING_IMAGE = {
  url: openingRadhaKrishnaImg,
  alt: 'Radha and Krishna joining hands inside a royal burgundy and gold palace arch',
};

export const INTRO_IMAGE = {
  url: introCoupleImg,
  alt: 'Tushal and Tanya standing together holding hands inside a royal burgundy palace arch',
};

export const WARDROBE_ROOM_IMAGE = {
  url: royalWardrobeRoomImg,
  alt: 'Private royal palace dressing room with carved antique gold wardrobe, lehengas, sherwanis, and ornate mirror',
};

export const FINAL_IMAGE = {
  url: finalCoupleImg,
  alt: 'Tushal and Tanya holding hands and smiling warmly inside a romantic burgundy and gold arch',
};

export const CHAMBERS: ChamberMeta[] = [
  { id: 'opening-chamber', label: 'Opening' },
  { id: 'intro-chamber', label: 'Welcome' },
  { id: 'mehendi-chamber', label: 'Mehendi' },
  { id: 'haldi-chamber', label: 'Haldi' },
  { id: 'sangeet-chamber', label: 'Sangeet' },
  { id: 'wedding-chamber', label: 'The Wedding' },
  { id: 'wardrobe-chamber', label: 'Royal Wardrobe' },
  { id: 'final-chamber', label: 'Finale' },
];

export const CEREMONY_CHAMBERS: CeremonyChamberData[] = [
  {
    id: 'mehendi-chamber',
    lookKey: 'mehendi',
    floralTheme: 'mehendi',
    title: 'Mehendi',
    quote: '“Mehendi, laughter and a little bit of magic.”',
    dressCode: 'Pista Green Florals',
    imageUrl: mehendiCoupleImg,
    imageAlt: 'Tanya seated in a pista green lehenga and Tushal leaning beside her in an ivory and green kurta',
    iconType: 'spa',
    hasFloralCorners: true,
  },
  {
    id: 'haldi-chamber',
    lookKey: 'haldi',
    floralTheme: 'haldi',
    title: 'Haldi',
    quote: '“A little sunshine, a lot of happiness.”',
    dressCode: 'Indo-Western',
    imageUrl: haldiCoupleImg,
    imageAlt: 'Tushal and Tanya laughing playfully in yellow and mustard Haldi attire surrounded by marigolds',
    iconType: 'sun',
    hasFloralCorners: true,
  },
  {
    id: 'sangeet-chamber',
    lookKey: 'sangeet',
    floralTheme: 'sangeet',
    title: 'Sangeet',
    quote: '“An evening of music, sparkle and endless celebrations.”',
    dressCode: 'Champagne Gold & Deep Wine',
    imageUrl: sangeetCoupleImg,
    imageAlt: 'Tushal gently holding Tanya hand in a graceful Sangeet dance pose beneath palace chandeliers',
    iconType: 'music',
    hasFloralCorners: true,
  },
  {
    id: 'wedding-chamber',
    lookKey: 'wedding',
    floralTheme: 'wedding',
    title: 'The Wedding',
    dateLabel: '12 December 2026',
    quote: '“A forever kind of beginning.”',
    dressCode: 'Traditional Indian Attire',
    etiquetteNote:
      '“Red is exclusively reserved for the bride on her wedding day. Guests are kindly requested to avoid wearing red.”',
    imageUrl: weddingCoupleImg,
    imageAlt: 'Tanya in a crimson bridal lehenga and Tushal in an ivory sherwani gazing at each other beneath the royal mandap',
    iconType: 'heart',
    hasFloralCorners: true,
    brightGoldFrame: true,
  },
];

export const WARDROBE_LOOKS: Record<WardrobeLookKey, WardrobeLook> = {
  mehendi: {
    key: 'mehendi',
    floralTheme: 'mehendi',
    tabLabel: 'Mehendi',
    img: mehendiCoupleImg,
    title: 'Mehendi Ensemble',
    sub: '“Mehendi, laughter and a little bit of magic.”',
    bride: 'Pista & emerald green embroidered lehenga',
    groom: 'Coordinated ivory & green traditional kurta',
    guest: 'Pista Green Florals',
    swatches: [
      { name: 'Pista Sage', hex: '#9DB18C' },
      { name: 'Emerald Leaf', hex: '#4F6D48' },
      { name: 'Ivory Silk', hex: '#FFF8EE' },
    ],
  },
  haldi: {
    key: 'haldi',
    floralTheme: 'haldi',
    tabLabel: 'Haldi',
    img: haldiCoupleImg,
    title: 'Haldi Ensemble',
    sub: '“A little sunshine, a lot of happiness.”',
    bride: 'Vibrant yellow traditional lehenga with floral styling',
    groom: 'Ivory & mustard-yellow traditional kurta',
    guest: 'Indo-Western',
    swatches: [
      { name: 'Marigold Sun', hex: '#E3A82B' },
      { name: 'Saffron Mustard', hex: '#C6841D' },
      { name: 'Warm Ivory', hex: '#FFF8EE' },
    ],
  },
  sangeet: {
    key: 'sangeet',
    floralTheme: 'sangeet',
    tabLabel: 'Sangeet',
    img: sangeetCoupleImg,
    title: 'Sangeet Ensemble',
    sub: '“An evening of music, sparkle and endless celebrations.”',
    bride: 'Champagne gold & wine embellished designer lehenga',
    groom: 'Tailored black & burgundy Indo-western outfit',
    guest: 'Champagne Gold & Deep Wine',
    swatches: [
      { name: 'Champagne Gold', hex: '#E9C178' },
      { name: 'Velvet Wine', hex: '#711D36' },
      { name: 'Midnight Noir', hex: '#1F141A' },
    ],
  },
  wedding: {
    key: 'wedding',
    floralTheme: 'wedding',
    tabLabel: 'Wedding',
    img: weddingCoupleImg,
    title: 'The Wedding Ensemble',
    sub: '“A forever kind of beginning.”',
    bride: 'Traditional crimson-red bridal lehenga with intricate embroidery',
    groom: 'Ivory & champagne embroidered sherwani',
    guest: 'Traditional Indian Attire (Red reserved exclusively for the bride)',
    swatches: [
      { name: 'Champagne', hex: '#F2E2D2' },
      { name: 'Antique Gold', hex: '#C6A15B' },
      { name: 'Royal Burgundy', hex: '#481323' },
    ],
  },
};
