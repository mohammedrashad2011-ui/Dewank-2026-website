import { artLayout, fit, themes } from "@/app/lib/name-gift/layout.mjs";
import type { Shape } from "@/app/lib/name-gift/public";

export type Theme = keyof typeof themes;

/** The poster or wallpaper, drawn with the same colours and positions as the downloaded file. */
export function Art({ shape, theme, label, title, w = 203.2, h = 254, centre, className }: { shape: Shape; theme: Theme; label?: string; title?: string; w?: number; h?: number; centre?: number; className?: string }) {
  const colour = themes[theme], { disc, name, label: at } = artLayout(shape.b, w, h, centre);
  return <svg className={className} viewBox={`0 0 ${w} ${h}`} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
    <rect width={w} height={h} fill={colour.background} />
    <circle cx={disc.cx} cy={disc.cy} r={disc.r} fill={colour.disc} />
    <path d={shape.d} transform={`translate(${name.x} ${name.y}) scale(${name.k})`} fill={colour.name} />
    {label ? <text x={at.x} y={at.y} fontSize={at.size} fontWeight={700} textAnchor="middle" direction="ltr" fill={colour.text}>{label}</text> : null}
  </svg>;
}

/** The name alone, in the current text colour. */
export function Word({ shape, title, className }: { shape: Shape; title?: string; className?: string }) {
  const [x, y, w, h] = shape.b;
  return <svg className={className} viewBox={`${x} ${y} ${w} ${h}`} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}><path d={shape.d} fill="currentColor" /></svg>;
}

/** The top of the tattoo sheet: real sizes, each with a bar to check against a ruler. */
export function TattooSheet({ shape, name, title }: { shape: Shape; name: string; title: string }) {
  const ratio = shape.b[3] / shape.b[2], rows = [];
  let y = 50;
  for (const size of [30, 45, 60, 80, 110, 140]) {
    const height = size * ratio;
    if (y + height + 16 > 265) continue;
    const at = fit(shape.b, { x: 18, y, w: size, h: height }), bar = y + height + 4;
    rows.push(<g key={size}>
      <path d={shape.d} transform={`translate(${at.x} ${at.y}) scale(${at.k})`} />
      <path d={`M18 ${bar - 1.4}v2.8M18 ${bar}h${size}m0-1.4v2.8`} stroke="currentColor" strokeWidth=".5" fill="none" />
      <text x={size + 23} y={bar + 1.6} fontSize="5">{size / 10} cm</text>
    </g>);
    y = bar + 12;
  }
  return <svg viewBox="0 0 210 279" role="img" aria-label={title} fill="currentColor" direction="ltr">
    <rect width="210" height="279" fill="#fff" /><text x="18" y="24" fontSize="8" fontWeight="700">{`${name} in Arabic, real sizes`}</text>
    <text x="18" y="34" fontSize="4.6">Print at 100% and check one bar with a ruler.</text>{rows}
  </svg>;
}
