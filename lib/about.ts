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
      { src: '/graphicDesignSamples/kt-menu.webp', caption: 'noodle menu', tall: true },
      { src: '/graphicDesignSamples/oit-picnic.webp', caption: 'picnic poster', tall: true },
      { src: '/graphicDesignSamples/game-night.webp', caption: 'game night poster', tall: true },
    ],
  },
  {
    id: 'concerts',
    label: 'concerts',
    title: 'see you in the pit',
    text: "I'm almost always listening to music, and I love seeing artists live. I took these.",
    src: '/stickers/TAMEIMPALASTICKER.png',
    alt: 'Tame Impala ticket sticker',
    x: 57,
    y: 12,
    w: 37,
    tilt: 5,
    prints: [
      { src: '/concertPhotos/tyler.JPEG', caption: 'tyler' },
      { src: '/concertPhotos/tame.JPEG', caption: 'tame impala' },
      { src: '/concertPhotos/pink.JPEG', caption: 'pinkpantheress', position: 'center 60%' },
      { src: '/concertPhotos/twice.JPEG', caption: 'twice' },
      { src: '/concertPhotos/ian.JPEG', caption: 'dpr ian', position: 'center 70%' },
      { src: '/concertPhotos/jane.JPEG', caption: 'baby jane' },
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
  | { src: string; alt: string; caption: string; /** which side the caption sits on, away from any square */ side?: 'right' | 'center'; position?: string }
  | { big: string; line: string; sub: string; color: Tone; sticker?: string; go: string }
);

export type Tone = 'matcha' | 'butter' | 'pine' | 'berry' | 'sky' | 'clay' | 'lilac' | 'cream';

export const FIELD = { w: 211, h: 88 };

export const FIELD_ITEMS: FieldItem[] = [
  { x: 32, y: 1, w: 15, h: 20, src: '/google2024.jpg', caption: 'google, 2024', alt: 'Leah at Google in 2024', position: 'center 55%' },
  { x: 58, y: 1, w: 15, h: 19, src: '/bloombergSign.jpg', caption: 'tech at bloomberg', side: 'right', alt: 'Leah at Bloomberg with a TechAtBloomberg sign', position: 'center 30%' },
  { x: 3, y: 19, w: 27, h: 28, src: '/me.jpg', caption: "that's me", alt: 'Leah', position: '52% center' },
  { x: 82, y: 27, w: 16, h: 21, src: '/macys.jpg', caption: "macy's tech office", alt: "Leah at Macy's tech office", position: 'center 70%' },
  { x: 105, y: 1, w: 14, h: 19, src: '/google.jpg', caption: 'google, 2025', side: 'center', alt: 'Leah at Google in 2025', position: 'center 45%' },
  { x: 25, y: 37, w: 15, big: '', line: 'rutgers', sub: 'class of ’27', color: 'matcha', sticker: '/logos/rutgers.png', go: '#board' },
  { x: 44, y: 14, w: 17, big: '118', line: 'new places to eat', sub: 'tried in 2025', color: 'butter', go: 'food' },
  { x: 93, y: 12, w: 14, big: '', line: 'matcha', sub: 'whisked at home', color: 'berry', sticker: '/stickers/matchasticker.png', go: 'matcha' },
  { x: 94, y: 40, w: 15, big: '200+', line: 'merchants', sub: 'got my ai chatbot', color: 'sky', go: '#board' },
  { x: 121, y: 63, w: 26, h: 18, src: '/microsoftRSVP.jpg', caption: 'microsoft, 2024', side: 'center', alt: 'Leah and friends at Microsoft in 2024', position: '50% 60%' },
  { x: 126, y: 1, w: 23, h: 16, src: '/rerootPresentation.JPEG', caption: 'the reroot pitch', side: 'center', alt: 'Leah presenting reroot at Techstart' },
  { x: 106, y: 29, w: 23, h: 15, src: '/bloombergMic.jpg', caption: 'on the mic at bloomberg', side: 'center', alt: 'Leah on the mic at Bloomberg', position: '55% 40%' },
  { x: 36, y: 34, w: 26, h: 17, src: '/oitTeam.jpg', caption: 'rutgers help desk', side: 'center', alt: 'Leah with the Rutgers IT help desk team' },
  { x: 130, y: 41, w: 24, h: 16, src: '/bloombergGroup.jpg', caption: 'women in data, bloomberg 2025', alt: 'The Women in Data group at Bloomberg', position: '50% 60%' },
  { x: 116, y: 11, w: 16, big: '4.6', line: 'noodle shop stars', sub: 'i managed it', color: 'berry', go: '#board' },
  { x: 142, y: 13, w: 14, big: 'top 5', line: 'reroot', sub: 'at techstart 2026', color: 'clay', go: '#board' },
  { x: 54, y: 45, w: 14, big: '1,000+', line: 'computers fixed', sub: 'at my high school', color: 'pine', go: '#board' },
  { x: 125, y: 31, w: 15, big: '', line: 'diamond', sub: 'overwatch support', color: 'lilac', sticker: '/stickers/profilesticker.png', go: 'games' },
  { x: 63, y: 23, w: 16, h: 21, src: '/startupGrind2024.jpg', caption: 'startup grind ’24', side: 'right', alt: 'Leah at Startup Grind 2024' },
  { x: 71, y: 3, w: 27, h: 17, src: '/startup2025.jpg', caption: 'startup grind ’25', side: 'center', alt: 'Leah and friends at Startup Grind 2025' },
  { x: 33, y: 56, w: 25, h: 17, src: '/bloombergPanel.jpg', caption: 'on a panel', side: 'center', alt: 'Leah speaking at Bloomberg', position: '40% 40%' },
  { x: 4, y: 57, w: 25, h: 18, src: '/microsoftAI.jpg', caption: 'microsoft ai tour, 2026', alt: 'Leah at the Microsoft AI Tour' },
  { x: 156, y: 3, w: 21, h: 28, src: '/microsoftSurface.jpg', caption: 'a very big laptop, ai tour', alt: 'Leah standing on a giant Microsoft Surface laptop that says Hi Leah, holding a pen taller than a person' },
  { x: 157, y: 56, w: 28, h: 21, src: '/microsoftLab.jpg', caption: 'coding at the microsoft ai tour', side: 'right', alt: 'A laptop with code open in a hands-on session at the Microsoft AI Tour' },
  { x: 161, y: 34, w: 28, h: 19, src: '/venmoTalk.jpg', caption: "talk by venmo's co-founder", alt: 'Leah and friends at a talk by the co-founder of Venmo' },
  { x: 180, y: 8, w: 30, h: 23, src: '/macysInterns.jpg', caption: "macy's interns, after our final presentation", alt: "Leah with the Macy's intern class after their final presentation" },
  { x: 187, y: 59, w: 26, h: 19, src: '/macysFirstDay.jpg', caption: "first day at macy's", alt: "Leah and the other Macy's interns on their first day" },
  { x: 191, y: 33, w: 20, h: 24, src: '/rerootTeam.jpg', caption: 'presenting reroot', alt: 'Leah and the reroot team before presenting', position: 'center 75%' },
  { x: 60, y: 64, w: 30, h: 17, src: '/arcellx.jpg', caption: 'visiting arcellx, 2025', alt: 'A visit to Arcellx' },
  { x: 90, y: 59, w: 23, h: 15, src: '/bloomberg.jpg', caption: 'teamwork at bloomberg', alt: 'Leah working with teammates at Bloomberg', position: '35% 40%' },
  { x: 23, y: 68, w: 15, big: 'java', line: 'girls who code', sub: 'i taught it weekly', color: 'lilac', go: '#board' },
  { x: 144, y: 69, w: 15, big: '', line: 'poster person', sub: 'made in adobe', color: 'butter', sticker: '/stickers/adobesticker.png', go: 'design' },
  { x: 50, y: 67, w: 14, big: 'django', line: 'my first app', sub: 'for making friends', color: 'pine', go: 'me' },
  { x: 165, y: 80, w: 14, big: '', line: 'construction specialties', sub: 'ai engineer intern', color: 'cream', sticker: '/logos/cs.png', go: '#board' },
  { x: 197, y: 81, w: 13, big: '', line: "macy's", sub: 'ai + data co-op', color: 'cream', sticker: '/logos/macys.png', go: '#board' },
  { x: 106, y: 68, w: 16, big: 'hi!', line: 'come say it', sub: 'i answer emails', color: 'matcha', go: '#say-hi' },
];

export type BoardCard = {
  id: string;
  where: string;
  when: string;
  headline: string;
  color?: Tone;
  photo?: { src: string; alt: string; position?: string };
  link?: { label: string; href: string };
  logo?: string;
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
    logo: '/logos/rutgers.png',
    when: '2024 to now',
    headline: 'I lead a help desk of 200 consultants',
    photo: { src: '/oitTeam.jpg', alt: 'Leah with the Rutgers IT help desk team', position: '62% center' },
  },
  {
    id: 'macys',
    where: "Macy's",
    logo: '/logos/macys.png',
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
    id: 'cs',
    where: 'Construction Specialties',
    logo: '/logos/cs.png',
    when: '2025 to 2026',
    headline: 'I came as an AI engineer intern and stayed for a co-op',
    color: 'sky',
  },
  {
    id: 'rutgers',
    where: 'Rutgers University',
    logo: '/logos/rutgers.png',
    when: 'May 2027',
    headline: 'I graduate with computer science and business analytics',
    color: 'matcha',
    link: { label: 'See my résumé', href: '/resume' },
  },
];
