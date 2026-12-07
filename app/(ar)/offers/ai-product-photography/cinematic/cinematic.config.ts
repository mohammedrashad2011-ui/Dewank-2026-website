/**
 * Cinematic sequence configuration. To ship a new version: replace the asset folder under
 * public/offers/ai-product-photography/, then change `version`, `assetBase` and the numbers below.
 * The component and the timing code read everything from here.
 */
export type CinematicVariant = "desktop" | "mobile";

export type CinematicTiming = {
  /** Frames (1-based, counted from f001) that play during the active share of scroll. */
  activeFrames: number;
  /** Share of scroll progress mapped to the active frames. */
  activeShare: number;
  /** Final share of scroll progress that holds the last frame. */
  holdShare: number;
  /** Push-in scale at progress 0 and at progress 1. */
  zoomFrom: number;
  zoomTo: number;
};

export type CinematicConfig = {
  version: string;
  assetBase: string;
  frameCount: Record<CinematicVariant, number>;
  /** Viewports narrower than this use the mobile frame set. */
  mobileMaxWidth: number;
  /** Frame shown before the sequence loads (1-based). */
  posterFrame: number;
  /** Frame shown when reduced motion is requested (1-based). */
  reducedMotionFrame: number;
  /** Height of the scroll track in svh units, per viewport set. */
  scrollLengthSvh: Record<CinematicVariant, number>;
  timing: CinematicTiming;
  /** Push-in anchor (pouch centre) as a fraction of the frame. */
  anchor: Record<CinematicVariant, { x: number; y: number }>;
  /**
   * Upper bound for the mobile canvas device pixel ratio. The mobile frames are 540x675 and are drawn about 1.4x wider
   * than the viewport's CSS width, so a canvas denser than this adds pixels to raster and upload without adding detail.
   */
  mobileDprCap: number;
  /** Internal canvas resolution of the desktop stage (the mobile canvas follows the viewport). */
  canvasSize: { desktop: { w: number; h: number } };
  lighting: {
    /** Black overlay strength on the blurred mobile fill. */
    fillDim: number;
    /** Fraction of the mobile image height feathered into the fill at top and bottom. */
    featherEdge: number;
    /** Share of the mobile viewport width the pouch should span. */
    pouchViewportShare: number;
    /** Pouch width as a share of the mobile frame width. */
    pouchFrameShare: number;
    /** Vertical shift of the mobile image, as a fraction of stage height (negative = up). */
    mobileBiasY: number;
  };
};

export const cinematicConfig: CinematicConfig = {
  version: "v2",
  assetBase: "/offers/ai-product-photography/cinematic-v2",
  frameCount: { desktop: 190, mobile: 190 },
  mobileMaxWidth: 767,
  posterFrame: 1,
  reducedMotionFrame: 190,
  scrollLengthSvh: { desktop: 320, mobile: 250 },
  timing: { activeFrames: 108, activeShare: 0.7, holdShare: 0.02, zoomFrom: 1.0, zoomTo: 1.08 },
  anchor: {
    desktop: { x: 522 / 1280, y: 373 / 720 },
    mobile: { x: 0.5, y: 373 / 720 },
  },
  mobileDprCap: 1.5,
  canvasSize: { desktop: { w: 960, h: 540 } },
  lighting: { fillDim: 0.45, featherEdge: 0.12, pouchViewportShare: 0.6, pouchFrameShare: 0.61, mobileBiasY: -0.1 },
};

export function frameUrl(cfg: CinematicConfig, variant: CinematicVariant, frame: number): string {
  return `${cfg.assetBase}/${variant}/f${String(frame).padStart(3, "0")}.webp`;
}
