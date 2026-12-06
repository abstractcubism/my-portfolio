'use client';

import { useEffect, useRef, useState } from 'react';
import { LAB, slug } from './labData';

type Line = { kind: 'cmd' | 'out' | 'link'; text: string; href?: string };

const typeOut = (lines: Line[], push: (l: Line) => void, done: () => void) => {
  let k = 0;
  const id = window.setInterval(() => {
    if (k >= lines.length) {
      window.clearInterval(id);
      done();
      return;
    }
    push(lines[k++]);
  }, 70);
  return () => window.clearInterval(id);
};

/** 9 · Terminal: ls / cat your way through the projects. Type or click. */
export default function TerminalProjects() {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const busyRef = useRef(false);
  const queue = useRef<string[]>([]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    if (busyRef.current) {
      queue.current.push(cmd);
      return;
    }
    const out: Line[] = [{ kind: 'cmd', text: cmd }];
    const [verb, ...rest] = cmd.split(/\s+/);
    const arg = rest.join(' ').replace(/\.md$/, '');
    if (verb === 'ls') {
      LAB.forEach((p) => out.push({ kind: 'link', text: `${slug(p)}.md`, href: slug(p) }));
    } else if (verb === 'cat' || verb === 'open') {
      const p = LAB.find((x) => slug(x) === arg || x.title.toLowerCase() === arg.toLowerCase());
      if (!p) out.push({ kind: 'out', text: `cat: ${arg}: no such project (try ls)` });
      else {
        out.push({ kind: 'out', text: `# ${p.title}` });
        out.push({ kind: 'out', text: p.description });
        out.push({ kind: 'out', text: `stack:  ${p.tags.join(' · ')}` });
        out.push({ kind: 'out', text: `result: ${p.result}` });
        if (p.github) out.push({ kind: 'link', text: `→ ${p.github.replace('https://', '')}`, href: p.github });
      }
    } else if (verb === 'clear') {
      setLines([]);
      return;
    } else if (verb === 'help') {
      out.push({ kind: 'out', text: 'ls · cat <project> · clear · help' });
    } else {
      out.push({ kind: 'out', text: `${verb}: command not found (try help)` });
    }
    busyRef.current = true;
    setBusy(true);
    typeOut(out, (l) => setLines((prev) => [...prev, l]), () => {
      busyRef.current = false;
      setBusy(false);
      const next = queue.current.shift();
      if (next) run(next);
    });
  };

  // auto-run `ls` once
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    run('ls ~/projects');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  return (
    <div ref={rootRef} className="mx-auto max-w-4xl px-6">
      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#11140f] shadow-2xl">
        <div className="flex h-9 items-center gap-2 bg-[#1c211a] px-4">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-[11px] text-neutral-400">leah@portfolio: ~/projects</span>
        </div>
        <div ref={bodyRef} className="h-[26rem] overflow-y-auto p-5 font-mono text-[13px] leading-relaxed text-[#cfe8c0]" onClick={() => document.getElementById('term-in')?.focus()}>
          {lines.map((l, k) =>
            l.kind === 'cmd' ? (
              <p key={k} className="mt-2">
                <span className="text-[#8fd16a]">leah@portfolio</span>
                <span className="text-neutral-500">:~$ </span>
                {l.text}
              </p>
            ) : l.kind === 'link' ? (
              <button
                key={k}
                onClick={(e) => {
                  e.stopPropagation();
                  if (l.href?.startsWith('http')) window.open(l.href, '_blank', 'noopener');
                  else run(`cat ${l.text}`);
                }}
                className="block text-left text-[#f3d36b] underline-offset-4 hover:underline"
              >
                {l.text}
              </button>
            ) : (
              <p key={k} className={l.text.startsWith('#') ? 'mt-1 font-bold text-white' : 'text-[#cfe8c0]/85'}>
                {l.text}
              </p>
            )
          )}
          <form
            className="mt-2 flex"
            onSubmit={(e) => {
              e.preventDefault();
              run(input);
              setInput('');
            }}
          >
            <span className="text-[#8fd16a]">leah@portfolio</span>
            <span className="text-neutral-500">:~$&nbsp;</span>
            <input
              id="term-in"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Terminal command"
              autoComplete="off"
              spellCheck={false}
              className="flex-1 bg-transparent text-[#cfe8c0] caret-[#8fd16a] outline-none"
              placeholder={busy ? '' : 'try: cat reroot'}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
