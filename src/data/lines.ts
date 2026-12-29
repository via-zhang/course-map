// The subject lines and their routes across the map
import type { Line } from "./types.ts";

export const lines: Line[] = [
  {
    id: "environment",
    name: "Geography & Environment",
    letter: "E",
    start: 0,
    rows: [1, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 2, 2, 2, 3, 4, 4, 3, 2, 1],
    startBadge: [-36, 0],
    endBadge: [36, -12],
  },
  {
    id: "gis",
    name: "GIS & Remote Sensing",
    letter: "G",
    start: 0,
    rows: [0, 0, 0, 0, 1, 0, 0, 1, 1, 2, 3, 3, 3, 3, 2, 1, 1, 1, 1, 1, 2, 1, 2],
    startBadge: [-36, 0],
    endBadge: [67, -9],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    letter: "A",
    start: 6,
    rows: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 1, 0, 0, 1],
    startBadge: [0, 38],
    endBadge: [36, -12],
  },
  {
    id: "math",
    name: "Math & Statistics",
    letter: "M",
    start: 1,
    rows: [2, 3, 3, 3, 3, 3, 2, 3, 3, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 1, 2],
    startBadge: [-36, 0],
    endBadge: [0, 38],
  },
  {
    id: "programming",
    name: "Programming & Computing",
    letter: "P",
    start: 1,
    rows: [4, 3, 4, 4, 4, 3, 4, 4, 4, 3, 4, 4, 4, 4, 3, 3, 2, 2, 3, 3, 2, 2],
    startBadge: [-36, 0],
    endBadge: [67, 9],
  },
];
