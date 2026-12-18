type Spot = {
  type: "glow" | "shimmer" | "sway" | "screenPulse" | "lineRun" | "steam";
  clipPath?: string;
  path?: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export const sceneMotion: Record<
  number,
  {
    panX: number;
    panY: number;
    zoom?: number;
    dust: number;
    sunlight: Pick<Spot, "x" | "y" | "w" | "h">;
    spots: Spot[];
  }
> = {
  12: {
    zoom: 0.045,
    panX: 0.9,
    panY: -1.35,
    dust: 10,
    sunlight: { x: 38, y: 44, w: 27, h: 23 },
    spots: [
      { type: "glow", x: 67, y: 19, w: 8, h: 13 },
      { type: "glow", x: 46, y: 68, w: 7, h: 11 },
      { type: "glow", x: 85, y: 64, w: 6, h: 10 },
    ],
  },
  11: {
    zoom: 0.04,
    panX: 0.25,
    panY: 0,
    dust: 9,
    sunlight: { x: 33, y: 4, w: 10, h: 32 },
    spots: [
      {
        type: "shimmer",
        x: 54.5,
        y: 44.6,
        w: 6.6,
        h: 8.4,
        clipPath: "polygon(31% 1%, 99% 12%, 81% 92%, 55% 83%, 40% 99%, 1% 96%)",
      },
    ],
  },
  10: {
    zoom: 0.045,
    panX: 0.9,
    panY: -0.45,
    dust: 12,
    sunlight: { x: 46, y: 10, w: 16, h: 49 },
    spots: [
      { type: "glow", x: 46, y: 1, w: 10, h: 16 },
      { type: "glow", x: 59, y: -2, w: 10, h: 16 },
      { type: "glow", x: 70, y: -4, w: 10, h: 16 },
      { type: "glow", x: 82, y: -6, w: 10, h: 16 },
    ],
  },
  9: {
    zoom: 0.045,
    panX: 1.3,
    panY: -0.95,
    dust: 10,
    sunlight: { x: 34, y: 7, w: 26, h: 29 },
    spots: [
      { type: "glow", x: 53, y: 3, w: 16, h: 12 },
      { type: "glow", x: 76, y: -5, w: 15, h: 12 },
      {
        type: "lineRun",
        x: 79,
        y: 60,
        w: 21,
        h: 3,
        path: "M0 24 Q55 72 100 21",
      },
    ],
  },
  8: {
    zoom: 0.035,
    panX: 1.25,
    panY: -0.65,
    dust: 6,
    sunlight: { x: 40, y: 3, w: 10, h: 35 },
    spots: [
      { type: "steam", x: 34.7, y: 56, w: 5.5, h: 13.4 },
      { type: "glow", x: 52, y: 3, w: 16, h: 11 },
    ],
  },
  7: {
    zoom: 0.035,
    panX: 1,
    panY: -0.55,
    dust: 6,
    sunlight: { x: 36, y: 2, w: 23, h: 24 },
    spots: [
      { type: "steam", x: 63, y: 68, w: 4, h: 11 },
      { type: "glow", x: 68, y: 7, w: 17, h: 10 },
    ],
  },
  6: {
    zoom: 0.04,
    panX: 1,
    panY: -0.5,
    dust: 6,
    sunlight: { x: 41, y: 2, w: 20, h: 20 },
    spots: [
      { type: "glow", x: 88, y: 18, w: 13, h: 15 },
      { type: "steam", x: 45, y: 60, w: 5, h: 12 },
    ],
  },
  5: {
    zoom: 0.04,
    panX: 1.4,
    panY: -0.2,
    dust: 7,
    sunlight: { x: 62, y: 2, w: 28, h: 21 },
    spots: [
      { type: "glow", x: 79, y: 11, w: 14, h: 12 },
      { type: "steam", x: 47.7, y: 62, w: 4.5, h: 12 },
    ],
  },
  4: {
    zoom: 0.05,
    panX: 0.9,
    panY: 0.2,
    dust: 9,
    sunlight: { x: 66, y: 9, w: 23, h: 41 },
    spots: [
      { type: "steam", x: 47.6, y: 59, w: 4.6, h: 12 },
      { type: "glow", x: 79, y: 17, w: 17, h: 16 },
      { type: "glow", x: 43, y: 18, w: 9, h: 6 },
      {
        type: "lineRun",
        x: 43,
        y: 19.4,
        w: 8.8,
        h: 2.6,
        path: "M0 11 L100 91",
      },
      {
        type: "shimmer",
        x: 71.5,
        y: 51.5,
        w: 14.7,
        h: 23.3,
        clipPath: "polygon(30% 6%, 99% 1%, 72% 86%, 1% 99%)",
      },
    ],
  },
  1: {
    panX: 1.5,
    panY: 0,
    dust: 10,
    sunlight: { x: 67, y: 32, w: 30, h: 56 },
    spots: [
      { type: "glow", x: 69, y: 37, w: 23, h: 28 },
      { type: "shimmer", x: 67, y: 37, w: 25.5, h: 34.5 },
      { type: "sway", x: 92, y: 41, w: 10, h: 11 },
      { type: "sway", x: 81, y: 88, w: 22, h: 15 },
    ],
  },
  3: {
    zoom: 0.04,
    panX: 1.1,
    panY: -0.4,
    dust: 8,
    sunlight: { x: 45, y: 15, w: 20, h: 35 },
    spots: [{ type: "glow", x: 50, y: 10, w: 15, h: 20 }],
  },
  2: {
    zoom: 0.05,
    panX: 1.25,
    panY: -1.25,
    dust: 10,
    sunlight: { x: 62, y: 34, w: 14, h: 26 },
    spots: [
      {
        type: "screenPulse",
        x: 58.1,
        y: 8,
        w: 36,
        h: 34.8,
        // Leave the graduate's silhouette outside the illuminated glass.
        clipPath:
          "polygon(0 24%,100% 0,100% 91%,74% 93%,77% 85%,76% 78%,72% 72%,65% 71%,61% 79%,62% 95%,0 100%)",
      },
      {
        type: "lineRun",
        x: 0,
        y: 0,
        w: 100,
        h: 100,
        path: "M42.25 66.47 C42.9 67.8 44.7 68.17 47.04 68.17 C52 68.17 56.6 65.95 61.4 63.82 C67 61.34 71.7 60.4 77.45 61.3",
      },
      { type: "glow", x: 62, y: -2, w: 12, h: 14 },
    ],
  },
};
