import Image from 'next/image';
import Link from 'next/link';
import { BOARD, FEATURE, type BoardCard } from '@/lib/about';
import s from './about.module.css';

function Meta({ card }: { card: BoardCard }) {
  return (
    <p className={s.meta}>
      <span>
        {/* eslint-disable-next-line @next/next/no-img-element -- small logo */}
        {card.logo && <img src={card.logo} alt="" />}
        {card.where}
      </span>
      <span>{card.when}</span>
    </p>
  );
}

/** What Leah has been up to, as a board of cards. */
export default function Board({ font }: { font: string }) {
  return (
    <section id="board" className={s.board} aria-label="What I've been up to">
      <article className={`${s.card} ${s.feature} ${s[FEATURE.color!]}`}>
        <Meta card={FEATURE} />
        <h2 className={font}>{FEATURE.headline}</h2>
        <div className={s.menu}>
          <Image src={FEATURE.photo!.src} alt={FEATURE.photo!.alt} width={600} height={776} sizes="22vw" />
        </div>
        <p className={s.facts}>A team of 10+ and 4.6 stars on Google</p>
      </article>
      {BOARD.map((c) => (
        <article key={c.id} className={`${s.card} ${c.photo ? s.shot : s[c.color!]}`}>
          {c.photo && <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(min-width: 64rem) 32vw, 90vw" style={{ objectPosition: c.photo.position }} />}
          <Meta card={c} />
          <h2 className={font}>{c.headline}</h2>
          {c.link && <Link href={c.link.href}>{c.link.label}</Link>}
        </article>
      ))}
    </section>
  );
}
