import Image from 'next/image';

type Photo = {
  src: string;
  alt: string;
  caption: string;
  rot: number;
  objectPosition?: string;
};

const PHOTOS: Photo[] = [
  {
    src: '/microsoftAI.jpg',
    alt: 'Leah at the Microsoft AI conference',
    caption: 'microsoft ai conference · 2026',
    rot: -4,
    objectPosition: '55% center',
  },
  {
    src: '/bloomberg.jpg',
    alt: 'Leah at Bloomberg Women in Data',
    caption: 'bloomberg: women in data · 2025',
    rot: 3,
  },
  {
    src: '/startup2025CloseUp.jpg',
    alt: 'Leah at Startup Grind',
    caption: 'startup grind · 2025',
    rot: -2,
    objectPosition: '30% center',
  },
  {
    src: '/rerootPresentation.JPEG',
    alt: 'Presenting reroot at the Techstart competition',
    caption: 'techstart, top 5 · 2026',
    rot: 4,
  },
  {
    src: '/microsoftRSVP.jpg',
    alt: 'Leah with a group at Microsoft',
    caption: 'microsoft · 2024',
    rot: -3,
  },
];

export default function HeroPhotos() {
  return (
    <section
      aria-label="Events and conferences"
      className="relative z-[5] border-t border-[var(--border)] bg-[var(--background)] py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-8 font-mono text-[12px] uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
          out and about
        </p>
      </div>

      {/* Phones: swipeable strip. Desktop: one row across the content width. */}
      <ul
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-auto md:max-w-6xl md:snap-none md:justify-between md:gap-0 md:overflow-visible"
      >
        {PHOTOS.map((photo) => (
          <li
            key={photo.src}
            className="w-[62vw] max-w-[260px] shrink-0 snap-center md:w-[19%] md:max-w-none md:transition-transform md:duration-300 md:hover:z-10 md:hover:-translate-y-2 md:hover:rotate-0"
            style={{ rotate: `${photo.rot}deg` }}
          >
            <figure
              className="bg-white p-2.5 pb-3"
              style={{ boxShadow: '0 6px 24px rgba(0,0,0,0.16)' }}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#efe9df]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 220px, 62vw"
                  className="object-cover"
                  style={{ objectPosition: photo.objectPosition ?? 'center' }}
                />
              </div>
              <figcaption
                className="mt-2.5 text-center text-[15px] leading-tight text-neutral-700"
                style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}
              >
                {photo.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
