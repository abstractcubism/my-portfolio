import Image from 'next/image';
import { RESUME_PAGE, RESUME_SECTIONS } from '@/lib/resume';
import s from './resume.module.css';

let order = 0;
const MARKS = RESUME_SECTIONS.flatMap((section) => section.marks.map((box) => ({ id: section.id, box, order: order++ })));

/** Page one of the résumé with highlighter over the best lines. */
export default function ResumeSheet({ active, sizes }: { active?: string | null; sizes: string }) {
  return (
    <>
      <Image src={RESUME_PAGE.src} alt="Leah Hamilton’s résumé" width={RESUME_PAGE.width} height={RESUME_PAGE.height} sizes={sizes} quality={85} priority draggable={false} className={s.scan} />
      {MARKS.map(({ id, box: [left, top, width, height], order }) => (
        <i
          key={order}
          aria-hidden="true"
          className={`${s.mark} ${active && active !== id ? s.quiet : ''}`}
          style={{ left: `${left - 0.3}%`, top: `${top}%`, width: `${width + 0.6}%`, height: `${height}%`, animationDelay: `${0.7 + order * 0.16}s` }}
        />
      ))}
    </>
  );
}
