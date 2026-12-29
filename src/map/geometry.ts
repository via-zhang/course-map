// Positions and paths for the desktop map
import type { Course, Line, LineId } from "../data/types.ts";
import { lines } from "../data/lines.ts";
import { terms } from "../data/terms.ts";

export const SLOT = 112;
export const ROW = 92;
const LEFT = 84;
const RIGHT = 84;
const TOP = 116;
const BOTTOM = 48;
/** Space between lines that run side by side */
export const LINE_GAP = 8;
const CORNER = 12;

const slotCount = terms.reduce((sum, term) => sum + term.slots, 0);
const rowCount = Math.max(...lines.flatMap((line) => line.rows)) + 1;

export const width = LEFT + (slotCount - 1) * SLOT + RIGHT;
export const height = TOP + (rowCount - 1) * ROW + BOTTOM;

export const slotX = (slot: number) => LEFT + slot * SLOT;
export const rowY = (row: number) => TOP + row * ROW;

/** Left and right edges of each semester */
export const termBands = terms.map((term, index) => {
  const start = terms.slice(0, index).reduce((sum, t) => sum + t.slots, 0);
  const end = start + term.slots;
  return {
    ...term,
    x1: index === 0 ? 0 : slotX(start) - SLOT / 2,
    x2: index === terms.length - 1 ? width : slotX(end) - SLOT / 2,
  };
});

export const rowAt = (line: Line, slot: number): number | undefined =>
  line.rows[slot - line.start];

/** Where a level stretch of a line begins */
function runStart(line: Line, slot: number): number {
  let start = slot;
  while (rowAt(line, start - 1) === rowAt(line, slot)) start--;
  return start;
}

// Places lines that share a track side by side
const runOffsets = new Map<string, number>();
const runKey = (line: Line, slot: number) =>
  `${line.id}:${runStart(line, slot)}`;

for (let slot = 0; slot < slotCount; slot++) {
  for (let row = 0; row < rowCount; row++) {
    const sharing = lines.filter((line) => rowAt(line, slot) === row);
    if (sharing.length < 2) continue;
    const cameFrom = (line: Line) =>
      rowAt(line, runStart(line, slot) - 1) ?? Infinity;
    const sides = sharing.map(
      (_, index) => (index - (sharing.length - 1) / 2) * LINE_GAP,
    );
    const taken = sharing.map((line) => runOffsets.get(runKey(line, slot)));
    const free = sides.filter((side) => !taken.includes(side));
    sharing
      .filter((line) => !runOffsets.has(runKey(line, slot)))
      .sort((a, b) => cameFrom(a) - cameFrom(b))
      .forEach((line, index) =>
        runOffsets.set(runKey(line, slot), free[index]),
      );
  }
}

export const offsetAt = (line: Line, slot: number) =>
  runOffsets.get(runKey(line, slot)) ?? 0;

export type Point = [x: number, y: number];

const pointAt = (line: Line, slot: number): Point => [
  slotX(slot),
  rowY(rowAt(line, slot)!) + offsetAt(line, slot),
];

/** Path with rounded corners */
export function roundedPath(points: Point[]): string {
  const [first, ...rest] = points;
  let path = `M${first}`;
  rest.forEach((point, index) => {
    const next = rest[index + 1];
    if (!next) {
      path += `L${point}`;
      return;
    }
    const previous = points[index];
    const toward = (target: Point): Point => {
      const dx = target[0] - point[0];
      const dy = target[1] - point[1];
      const length = Math.hypot(dx, dy);
      const step = Math.min(CORNER, length / 2) / (length || 1);
      return [point[0] + dx * step, point[1] + dy * step];
    };
    path += `L${toward(previous)}Q${point} ${toward(next)}`;
  });
  return path;
}

/** Route of a line across the map */
export function linePath(line: Line): string {
  const points: Point[] = [];
  line.rows.forEach((_, index) => {
    const [x, y] = pointAt(line, line.start + index);
    const previous = points.at(-1);
    if (previous && previous[1] !== y) {
      const middle = x - SLOT / 2;
      const run = Math.abs(y - previous[1]) / 2;
      points.push([middle - run, previous[1]], [middle + run, y]);
    }
    points.push([x, y]);
  });
  return roundedPath(points);
}

/** Badges at both ends of a line */
export function lineEnds(line: Line) {
  const last = line.start + line.rows.length - 1;
  return [
    { from: pointAt(line, line.start), offset: line.startBadge },
    { from: pointAt(line, last), offset: line.endBadge },
  ].map(({ from, offset }) => ({
    from,
    to: [from[0] + offset[0], from[1] + offset[1]] as Point,
  }));
}

/** Position of a station */
export function stationPoint(course: Course): Point {
  const { slot, row } = course.position;
  if (course.lines.length > 1) return [slotX(slot), rowY(row)];
  return pointAt(lines.find((line) => line.id === course.lines[0])!, slot);
}

export const lineColor = (id: LineId) => `var(--line-${id})`;

/** Arc between two related stations */
export function linkPath(from: Course, to: Course): string {
  const [x1, y1] = stationPoint(from);
  const [x2, y2] = stationPoint(to);
  const bow = Math.min(100, Math.max(64, Math.hypot(x2 - x1, y2 - y1) / 4));
  return `M${x1},${y1}Q${(x1 + x2) / 2},${(y1 + y2) / 2 - bow} ${x2},${y2}`;
}

function wrapAt(text: string, limit: number): string[] {
  const rows: string[] = [];
  for (const word of text.split(" ")) {
    const last = rows.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= limit)
      rows[rows.length - 1] = `${last} ${word}`;
    else rows.push(word);
  }
  return rows;
}

/** Splits a label into rows of similar length */
export function wrapLabel(text: string, limit = 15): string[] {
  const rowTotal = wrapAt(text, limit).length;
  let narrowest = limit;
  while (narrowest > 1 && wrapAt(text, narrowest - 1).length === rowTotal)
    narrowest--;
  return wrapAt(text, narrowest);
}
