// Positions and paths for the phone map
import type { Course, Line } from "../data/types.ts";
import { courses } from "../data/courses.ts";
import { lines } from "../data/lines.ts";
import { terms } from "../data/terms.ts";
import { offsetAt, roundedPath, rowAt, type Point } from "./geometry.ts";

export const STOP_HEIGHT = 64;
export const TERM_HEIGHT = 44;
const TRACK = 26;
const LEFT = 22;
/** Width of the lines area */
export const linesWidth = LEFT + 4 * TRACK + 22;

const trackX = (row: number) => LEFT + row * TRACK;

/** Semesters with their courses */
export const termStops = terms.map((term) => ({
  ...term,
  courses: courses
    .filter((course) => course.terms[0] === term.id)
    .sort(
      (a, b) =>
        a.position.slot - b.position.slot || a.position.row - b.position.row,
    ),
}));

const stops: { course: Course; y: number }[] = [];
const termTops = new Map<string, number>();
let y = 0;
for (const term of termStops) {
  termTops.set(term.id, y);
  y += TERM_HEIGHT;
  for (const course of term.courses) {
    stops.push({ course, y: y + STOP_HEIGHT / 2 });
    y += STOP_HEIGHT;
  }
}
export const verticalHeight = y;
export const termTop = (id: string) => termTops.get(id)!;

/** Route of a line down the map */
export function verticalPath(line: Line): string {
  const isOnLine = ({ course }: { course: Course }) =>
    course.lines.includes(line.id);
  const first = stops.findIndex(isOnLine);
  const last = stops.findLastIndex(isOnLine);

  const points: Point[] = [];
  for (const { course, y } of stops.slice(first, last + 1)) {
    const { slot } = course.position;
    const x = trackX(rowAt(line, slot)!) + offsetAt(line, slot);
    const previous = points.at(-1);
    // Move across just before the station
    if (previous && previous[0] !== x) {
      const end = y - 8;
      points.push(
        [previous[0], end - Math.abs(x - previous[0])],
        [x, end],
      );
    }
    points.push([x, y]);
  }
  return roundedPath(points);
}

/** Stations with their positions */
export const verticalStops = stops.map(({ course, y }) => {
  const { slot, row } = course.position;
  const line = lines.find((line) => line.id === course.lines[0])!;
  const offset = course.lines.length > 1 ? 0 : offsetAt(line, slot);
  return { course, x: trackX(row) + offset, y };
});
