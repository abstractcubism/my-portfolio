/*
 * Turns a scene into "after hours": an even dusk wash (multiply) over
 * everything below it, plus small, tight glows (screen) where something
 * actually gives off light. No big light cones: the room just goes dim.
 * Invisible (opacity 0) in day mode, so it fades in/out with the switch.
 */

export type Glow = {
  /** CSS position inside the scene, e.g. 'calc(35vw + 4rem)' */
  x: string;
  y: string;
  /** radius, any CSS length */
  r: string;
  /** rgb triplet like '255,214,140' */
  rgb?: string;
  strength?: number;
};

export const WARM = '255,206,140';

const glowCss = ({ x, y, r, rgb = WARM, strength = 0.75 }: Glow) =>
  `radial-gradient(circle ${r} at ${x} ${y}, rgba(${rgb},${strength}) 0%, rgba(${rgb},${(strength * 0.35).toFixed(2)}) 30%, rgba(${rgb},0) 100%)`;

export default function NightShade({
  className = '',
  glows = [],
  fixed = false,
}: {
  className?: string;
  glows?: Glow[];
  fixed?: boolean;
}) {
  const pos = fixed ? 'fixed' : 'absolute';
  return (
    <>
      <div aria-hidden className={`night-shade pointer-events-none ${pos} inset-0 ${className}`} />
      {glows.length > 0 && (
        <div
          aria-hidden
          className={`night-glow pointer-events-none ${pos} inset-0 ${className}`}
          style={{ background: glows.map(glowCss).join(',') }}
        />
      )}
    </>
  );
}
