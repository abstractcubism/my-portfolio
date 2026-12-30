import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { MdOutlineEmail } from 'react-icons/md';
import FooterReceipt from './FooterReceipt';

export default function Footer() {
  return (
    <footer
      data-night-scene
      id="contact"
      className="relative overflow-hidden bg-[var(--background)] px-6 pt-28 desktop:flex desktop:min-h-screen desktop:flex-col desktop:px-0 desktop:pt-[14vh]"
    >
      {/* Faint decorative rule at top (phones) */}
      <div className="absolute left-6 right-6 top-0 h-px bg-[var(--border)] desktop:hidden" />

      {/* desktop: the checkout end of the café counter. Tiled wall, counter, wood front. */}
      <div
        aria-hidden="true"
        data-night-surface="tiles"
        className="absolute inset-0 hidden bg-[#f4f1e6] desktop:block"
        style={{
          backgroundImage: 'linear-gradient(#e2e1d3 2px,transparent 2px),linear-gradient(90deg,#e2e1d3 2px,transparent 2px)',
          backgroundSize: '4rem 2rem',
        }}
      />
      <div aria-hidden="true" data-night-surface="counter" className="absolute inset-x-0 bottom-[9rem] hidden h-[1.4rem] border-y-[3px] border-[#2b2a26] bg-[linear-gradient(#cfa676,#b98a5c)] desktop:block" />
      <div aria-hidden="true" data-night-surface="floor" className="absolute inset-x-0 bottom-0 hidden h-[9rem] bg-[repeating-linear-gradient(90deg,#a87a4d_0_2.9rem,#9a6d43_2.9rem_3.1rem)] desktop:block" />

      <div className="absolute bottom-[calc(9rem+1.4rem-3px)] right-[max(6vw,calc(50%-34rem))] z-20 hidden desktop:block">
        <FooterReceipt />
      </div>

      {/* Spotlight-visible zone — no z-index so the blob shines over this content.
          Text turns white via JS; the green glow is visible on the cream background. */}
      <div className="relative mx-auto max-w-5xl pb-20 desktop:mx-0 desktop:ml-[max(6vw,calc(50%-34rem))] desktop:max-w-[calc(100%-36rem)] desktop:pb-0">
        <h2
          className="mb-10 text-[var(--foreground)] leading-[0.95]"
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(3.5rem, 9vw, 7.5rem)',
            letterSpacing: '-0.01em',
            position: 'relative',
            zIndex: 6,
          }}
        >
          let&apos;s be friends!
        </h2>
        <p
          className="mb-8 hidden max-w-[26rem] text-[1.25rem] italic leading-snug text-[var(--muted-foreground)] desktop:block"
          style={{ fontFamily: 'var(--font-display)', position: 'relative', zIndex: 6 }}
        >
          coffee chats, internships, side projects, or just saying hi. your receipt&apos;s printing on the counter →
        </p>

        <a
          href="mailto:leahhamiltonjobs@gmail.com"
          className="group inline-flex items-center gap-3 transition-colors duration-300 hover:text-[var(--color-accent)]"
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(1rem, 2.8vw, 1.75rem)',
            color: 'var(--muted-foreground)',
            position: 'relative',
            zIndex: 6,
          }}
        >
          <MdOutlineEmail
            className="flex-shrink-0 transition-colors duration-300 group-hover:text-[var(--color-accent)]"
            style={{ width: '1.1em', height: '1.1em', fontStyle: 'normal' }}
          />
          leahhamiltonjobs@gmail.com
          <span className="inline-block -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
            →
          </span>
        </a>
      </div>

      {/* Bottom bar — full-width, z:10, solid background masks the spotlight here.
          data-no-glow keeps its text out of the white-lighting JS loop. */}
      <div
        data-no-glow
        className="-mx-6 bg-[var(--background)] pb-12 desktop:absolute desktop:inset-x-0 desktop:bottom-0 desktop:mx-0 desktop:h-[9rem] desktop:bg-transparent desktop:pb-0 desktop:pt-[1.4rem] relative z-10"
      >
        <div className="mx-auto max-w-5xl px-6 border-t border-[var(--border)] pt-7 desktop:border-t-0 desktop:max-w-none desktop:mx-[max(6vw,calc(50%-34rem))] desktop:px-0 desktop:[&_*]:!text-[#fbf3da] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">

          {/* Socials */}
          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/leahhami"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-wide text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors duration-200"
            >
              <FaLinkedin style={{ width: '0.85rem', height: '0.85rem' }} />
              LinkedIn
            </a>
            <a
              href="https://github.com/abstractcubism"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-wide text-[var(--color-accent)] hover:opacity-70 transition-opacity duration-200"
            >
              <FaGithub style={{ width: '0.85rem', height: '0.85rem' }} />
              GitHub
            </a>
          </div>

          {/* Name + year */}
          <div className="flex items-center gap-4">
            <span
              className="text-[var(--muted-foreground)]"
              style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1rem' }}
            >
              leah hamilton
            </span>
            <span className="font-mono text-[0.625rem] text-[var(--muted-foreground)] opacity-60">
              © {new Date().getFullYear()}
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
