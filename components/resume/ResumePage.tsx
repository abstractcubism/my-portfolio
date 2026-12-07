import { FaArrowUpRightFromSquare, FaDownload } from 'react-icons/fa6';
import FooterBottom from '@/components/FooterBottom';
import ResumePreview from '@/components/ResumePreview';
import mobileStyles from '@/components/mobile/CafeMobile.module.css';

const RESUME_PATH = '/resume.pdf';

export default function ResumePage() {
  return (
    <>
      <main className={`${mobileStyles.pageWidth} pb-14 pt-24 desktop:hidden`}>
        <div className={mobileStyles.cork}>
          <article className={mobileStyles.receipt}>
            <h1 className={mobileStyles.title}>résumé</h1>
            <p className="mt-5 text-base font-medium text-[#33462b]">Leah Hamilton</p>
            <p className="mt-1 text-sm leading-relaxed text-[#665543]">Computer Science and Business Analytics &amp; IT · Rutgers University</p>
            <div className="mt-5 grid gap-2 border-t border-dashed border-[#ad987d] pt-4 font-mono text-xs">
              <a className={`${mobileStyles.primaryLink} gap-2`} href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
                <FaArrowUpRightFromSquare aria-hidden="true" /> open résumé PDF
              </a>
              <a className={`${mobileStyles.contactLink} justify-center text-[#355233]`} href={RESUME_PATH} download>
                <FaDownload aria-hidden="true" /> download PDF
              </a>
            </div>
          </article>
        </div>
      </main>
      <main className="relative hidden min-h-[100dvh] bg-[var(--background)] px-3 pb-24 pt-20 text-[var(--foreground)] sm:px-6 desktop:block">
        <div className="mx-auto flex w-full max-w-[75rem] justify-center">
          <section className="w-full">
            <div className="mx-auto w-full max-w-[71.25rem] rounded-[1.875rem] border border-[var(--border)] bg-[var(--card)]/92 p-3 shadow-[0_24px_80px_rgba(0,0,0,0.12)] backdrop-blur-sm sm:p-4">
              <div className="mb-3 flex flex-col gap-3 rounded-[1.375rem] border border-black/8 bg-[#efe9df] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                </p>

                <div className="flex flex-col items-stretch gap-3 sm:flex-row">
                  <a
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)]/88 px-4 py-2.5 font-mono text-[0.6875rem] tracking-[0.16em] text-[var(--foreground)] shadow-[0_16px_40px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] sm:px-5 sm:text-xs"
                  >
                    <FaArrowUpRightFromSquare className="h-3.5 w-3.5" />
                    open in new tab
                  </a>
                  <a
                    href={RESUME_PATH}
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/92 px-4 py-2.5 font-mono text-[0.6875rem] tracking-[0.16em] text-[var(--foreground)] shadow-[0_16px_40px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-subtle)] hover:text-[var(--color-accent)] sm:px-5 sm:text-xs"
                  >
                    <FaDownload className="h-3.5 w-3.5" />
                    download pdf
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.375rem] border border-black/8 bg-[#efe9df] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]">
                <ResumePreview src={`${RESUME_PATH}#page=1&zoom=page-width&toolbar=0&navpanes=0`} />
              </div>
            </div>
          </section>
        </div>
      </main>
      <div className="bg-[var(--background)] px-6 pb-12">
        <div className="mx-auto max-w-5xl">
          <FooterBottom />
        </div>
      </div>
    </>
  );
}
