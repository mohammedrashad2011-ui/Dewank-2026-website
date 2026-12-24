import type { CSSProperties } from "react";
import { photos, type Kind, type Layout, type Piece, type SectorKey } from "./month-data";

// One designed piece of the sample month. It is drawn in HTML from the same copy at any size: small in the calendar and
// large when it is open, with every measure taken from its own width. Decorative here, because the open piece's idea,
// caption and call to action are written as text beside it.

const source = (sector: SectorKey, photo: number, width: number) => `/offers/content/${sector}-${photo}-${width}.webp`;

function Photo({ sector, photo, large, first }: { sector: SectorKey; photo: number; large: boolean; first?: boolean }) {
  return large
    // eslint-disable-next-line @next/next/no-img-element -- fixed sizes made for this design
    ? <img src={source(sector, photo, 960)} srcSet={`${source(sector, photo, 640)} 640w, ${source(sector, photo, 960)} 960w`} sizes="(max-width: 920px) 78vw, 500px" width={960} height={1200} alt="" decoding="async" fetchPriority={first ? "high" : undefined} />
    // eslint-disable-next-line @next/next/no-img-element -- thumbnail of the same photo
    : <img src={source(sector, photo, 240)} width={240} height={300} alt="" decoding="async" />;
}

/** Longest line of the headline in characters. The stylesheet sets the type size from it, so every line fits. */
const longest = (lines: readonly string[]) => Math.max(...lines.map((line) => line.length));

/** Layouts without a photo. Their small version keeps the place of the smaller text as plain bars, as it is too small to read. */
const drawn = new Set<Layout>(["tip", "answer", "question", "notice", "closing"]);
const bars = (lines: readonly string[]) => lines.flatMap((line) => line.length > 22 ? [100, 62] : [Math.max(46, line.length * 4)]);

export function MonthPiece({ piece, sector, kind, layout, name, large = false, first }: { piece: Piece; sector: SectorKey; kind: Kind; layout: Layout; name: string; large?: boolean; first?: boolean }) {
  const shots = photos[sector][layout] ?? [];
  const { head, sub } = piece;
  const style = { "--len": longest(head), "--rows": head.length } as CSSProperties;

  return (
    <span className={`mp mp-${kind} mp-${layout}`} data-large={large ? "" : undefined} style={style}>
      {layout === "reel"
        ? <span className="mp-shots">{(large ? shots : shots.slice(0, 1)).map((photo, index) => <span key={photo} style={{ "--shot": index } as CSSProperties}><Photo sector={sector} photo={photo} large={large} />{large && <b>{sub[index]}</b>}</span>)}</span>
        : shots.length > 0 && <span className="mp-photo"><Photo sector={sector} photo={shots[0]} large={large} first={first} /></span>}

      {kind !== "post" && <span className="mp-bars">{(kind === "reel" ? [0, 1, 2] : [0]).map((bar) => <i key={bar} />)}</span>}
      {large && <span className="mp-name" dir="auto">{name}</span>}
      <span className="mp-head">{head.map((line) => <b key={line}>{line}</b>)}</span>

      {layout === "versus"
        ? <span className="mp-sides"><span><b>{sub[0]}</b>{large && <small>{sub[1]}</small>}</span><span><b>{sub[2]}</b>{large && <small>{sub[3]}</small>}</span></span>
        : layout === "poll"
          ? <span className="mp-choice">{sub.map((side) => <span key={side}>{side}</span>)}</span>
          : layout === "slider"
            ? <span className="mp-track"><i>{sub[0]}</i></span>
            : large && layout !== "reel" && <span className="mp-sub">{sub.map((line) => <span key={line}>{line}</span>)}</span>}
      {!large && drawn.has(layout) && <span className="mp-sub">{bars(sub).map((width, index) => <i key={index} style={{ width: `${width}%` }} />)}</span>}
    </span>
  );
}
