export type AboutSticker = {
  id: string;
  label: string;
  title: string;
  text: string;
  src: string;
  alt: string;
  /** where it sits on the lid and how wide it is, in % of the lid */
  x: number;
  y: number;
  w: number;
  tilt: number;
  /** a photo print rather than a cut-out sticker */
  photo?: boolean;
  prints?: { src: string; caption: string; position?: string; tall?: boolean }[];
  credit?: { label: string; url: string };
};

export const STICKERS: AboutSticker[] = [
  {
    id: 'me',
    label: 'me',
    title: 'nice to meet you',
    text: "I'm a senior at Rutgers studying computer science and business analytics, and I build AI and data tools at Macy's. I've been building since high school, starting with a friend-making app in Django.",
    src: '/me.jpg',
    alt: 'Leah',
    x: 6,
    y: 9,
    w: 23,
    tilt: -6,
    photo: true,
  },
  {
    id: 'design',
    label: 'design',
    title: 'i make posters too',
    text: 'I try to bring creativity to anything I work on, from this website to design work for past jobs. Most of it happens in Adobe Creative Cloud.',
    src: '/stickers/adobesticker.png',
    alt: 'Adobe Creative Cloud sticker',
    x: 36,
    y: 12,
    w: 15,
    tilt: 7,
    prints: [
      { src: '/graphicDesignSamples/kt-menu.webp', caption: 'noodle shop menu', tall: true },
      { src: '/graphicDesignSamples/oit-picnic.webp', caption: 'picnic poster', tall: true },
      { src: '/graphicDesignSamples/game-night.webp', caption: 'game night poster', tall: true },
    ],
  },
  {
    id: 'concerts',
    label: 'concerts',
    title: 'see you in the pit',
    text: "I'm almost always listening to music, and seeing artists live is one of my favorite things. I took these.",
    src: '/stickers/TAMEIMPALASTICKER.png',
    alt: 'Tame Impala ticket sticker',
    x: 57,
    y: 12,
    w: 37,
    tilt: 5,
    prints: [
      { src: '/concertPhotos/tyler.JPEG', caption: 'tyler' },
      { src: '/concertPhotos/pink.JPEG', caption: 'pinkpantheress', position: 'center 60%' },
      { src: '/concertPhotos/twice.JPEG', caption: 'twice' },
      { src: '/concertPhotos/ian.JPEG', caption: 'dpr ian', position: 'center 70%' },
    ],
  },
  {
    id: 'matcha',
    label: 'matcha',
    title: 'matcha enjoyer',
    text: "I'm always looking for new matcha spots when I'm not at home whisking my own. Try it with mango, or next to matcha beignets.",
    src: '/stickers/matchasticker.png',
    alt: 'Matcha latte sticker',
    x: 37,
    y: 47,
    w: 20,
    tilt: -5,
  },
  {
    id: 'games',
    label: 'games',
    title: 'diamond support',
    text: "Overwatch is my game, and Juno is my main. I'm also a big fan of Valorant, Destiny 2, Hades and Balatro.",
    src: '/stickers/profilesticker.png',
    alt: 'Juno from Overwatch sticker',
    x: 10,
    y: 57,
    w: 21,
    tilt: 6,
    credit: { label: '@Tsugumi_uwu', url: 'https://x.com/Tsugumi_uwu/status/1928739220765683767?s=20' },
  },
  {
    id: 'food',
    label: 'food',
    title: '118 new spots in 2025',
    text: "I'm always hunting for the next restaurant, café or dessert to add to my Beli. My favorites are on the receipt.",
    src: '/stickers/recieptsticker.png',
    alt: 'Restaurant receipt sticker',
    x: 68,
    y: 37,
    w: 24,
    tilt: 7,
  },
];

/** Something floating in the opening field. Sizes and places are in field units, FIELD.w by FIELD.h. */
export type FieldItem = { x: number; y: number; w: number; h?: number } & (
  | { src: string; alt: string; position?: string }
  | { big: string; line: string; sub: string; color: Tone; sticker?: string; go: string }
);

export type Tone = 'matcha' | 'butter' | 'pine' | 'berry' | 'sky' | 'clay' | 'lilac';

export const FIELD = { w: 200, h: 118 };

export const FIELD_ITEMS: FieldItem[] = [
  // the opening view
  { x: 45, y: 3, w: 14, h: 19, src: '/concertPhotos/tyler.JPEG', alt: 'Tyler, the Creator on stage' },
  { x: 73, y: 2, w: 14, h: 18, src: '/graphicDesignSamples/oit-picnic.webp', alt: 'Picnic poster Leah designed' },
  { x: 7, y: 24, w: 28, h: 29, src: '/me.jpg', alt: 'Leah', position: '52% center' },
  { x: 62, y: 35, w: 16, h: 21, src: '/macys.jpg', alt: "Leah at Macy's tech office", position: 'center 70%' },
  { x: 92, y: 31, w: 15, h: 20, src: '/concertPhotos/pink.JPEG', alt: 'PinkPantheress on stage', position: 'center 60%' },
  { x: 32, y: 38, w: 16, big: '’27', line: 'rutgers', sub: 'cs + business analytics', color: 'matcha', go: '#board' },
  { x: 55, y: 13, w: 19, big: '118', line: 'new places to eat', sub: 'tried in 2025', color: 'butter', go: 'food' },
  { x: 82, y: 13, w: 15, big: '', line: 'matcha', sub: 'whisked at home', color: 'berry', sticker: '/stickers/matchasticker.png', go: 'matcha' },
  { x: 75, y: 41, w: 16, big: '200+', line: 'merchants', sub: 'got my ai chatbot', color: 'sky', go: '#board' },
  // to the right
  { x: 111, y: 3, w: 14, h: 18, src: '/graphicDesignSamples/kt-menu.webp', alt: 'Noodle shop menu Leah designed', position: 'top' },
  { x: 143, y: 4, w: 24, h: 17, src: '/rerootPresentation.JPEG', alt: 'Leah presenting reroot at Techstart' },
  { x: 180, y: 6, w: 14, h: 19, src: '/concertPhotos/ian.JPEG', alt: 'DPR Ian on stage', position: 'center 70%' },
  { x: 112, y: 36, w: 26, h: 17, src: '/oitTeam.jpg', alt: 'Leah with the Rutgers IT help desk team' },
  { x: 160, y: 40, w: 15, h: 20, src: '/concertPhotos/twice.JPEG', alt: 'TWICE on stage' },
  { x: 121, y: 14, w: 18, big: '4.6', line: 'noodle shop stars', sub: 'i managed it', color: 'berry', go: '#board' },
  { x: 161, y: 15, w: 15, big: 'top 5', line: 'reroot', sub: 'at techstart 2026', color: 'clay', go: '#board' },
  { x: 134, y: 44, w: 17, big: '1,000+', line: 'computers fixed', sub: 'at my high school', color: 'pine', go: '#board' },
  { x: 173, y: 33, w: 16, big: '', line: 'diamond', sub: 'overwatch support', color: 'lilac', sticker: '/stickers/profilesticker.png', go: 'games' },
  // below
  { x: 8, y: 67, w: 16, h: 21, src: '/startupGrind2024.jpg', alt: 'Leah at Startup Grind 2024' },
  { x: 48, y: 63, w: 27, h: 17, src: '/concertPhotos/tame.JPEG', alt: 'Tame Impala on stage' },
  { x: 89, y: 68, w: 14, h: 18, src: '/graphicDesignSamples/game-night.webp', alt: 'Game night poster Leah designed' },
  { x: 122, y: 65, w: 24, h: 17, src: '/microsoftAI.jpg', alt: 'Leah at the Microsoft AI Tour' },
  { x: 180, y: 60, w: 15, h: 20, src: '/concertPhotos/jane.JPEG', alt: 'Baby Jane on stage' },
  { x: 21, y: 79, w: 17, big: 'java', line: 'girls who code', sub: 'i taught it weekly', color: 'lilac', go: '#board' },
  { x: 70, y: 73, w: 17, big: '', line: 'poster person', sub: 'made in adobe', color: 'butter', sticker: '/stickers/adobesticker.png', go: 'design' },
  { x: 100, y: 81, w: 16, big: 'django', line: 'my first app', sub: 'for making friends', color: 'pine', go: 'me' },
  { x: 144, y: 74, w: 17, big: 'hi!', line: 'come say it', sub: 'i answer emails', color: 'matcha', go: '#say-hi' },
];

export type BoardCard = {
  id: string;
  where: string;
  when: string;
  headline: string;
  color?: Tone;
  photo?: { src: string; alt: string; position?: string };
  link?: { label: string; href: string };
};

export const FEATURE: BoardCard = {
  id: 'noodles',
  where: 'Kuay Tiew Noodles and More',
  when: '2021 to 2025',
  headline: 'I managed a noodle shop, and designed its menu too',
  color: 'butter',
  photo: { src: '/graphicDesignSamples/kt-menu.webp', alt: 'The Kuay Tiew menu Leah designed' },
};

export const BOARD: BoardCard[] = [
  {
    id: 'help-desk',
    where: 'Rutgers IT',
    when: '2024 to now',
    headline: 'I lead a help desk of 200 consultants',
    photo: { src: '/oitTeam.jpg', alt: 'Leah with the Rutgers IT help desk team', position: '62% center' },
  },
  {
    id: 'macys',
    where: "Macy's",
    when: '2026 to now',
    headline: 'My chatbot turned 4-minute lookups into 60 seconds',
    photo: { src: '/macys.jpg', alt: "Leah at Macy's tech office", position: 'center 75%' },
  },
  {
    id: 'gwc',
    where: 'Girls Who Code',
    when: 'High school',
    headline: 'I ran weekly Java workshops as a mentor',
    color: 'lilac',
  },
  {
    id: 'techstart',
    where: 'Techstart',
    when: '2026',
    headline: 'I pitched reroot and placed top 5',
    photo: { src: '/rerootPresentation.JPEG', alt: 'Leah presenting reroot at Techstart' },
    link: { label: 'See reroot', href: '/projects' },
  },
  {
    id: 'laptops',
    where: 'Voorhees High School',
    when: '2023 to 2024',
    headline: 'I brought 1,000+ school computers back to life',
    color: 'berry',
  },
  {
    id: 'startup-grind',
    where: 'San Francisco',
    when: '2024 and 2025',
    headline: 'I went to Startup Grind twice',
    photo: { src: '/startupGrind2024.jpg', alt: 'Leah at Startup Grind 2024' },
  },
  {
    id: 'rutgers',
    where: 'Rutgers University',
    when: 'May 2027',
    headline: 'I graduate with computer science and business analytics',
    color: 'matcha',
    link: { label: 'See my résumé', href: '/resume' },
  },
];
