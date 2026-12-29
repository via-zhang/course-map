// Shared by the desktop and phone maps
import type { Course, LineId } from "../data/types.ts";
import { relatedCourses } from "../data/lookup.ts";

/** The current selection */
export interface MapProps {
  selected: Course | null;
  activeLine: LineId | null;
  onSelect: (id: string) => void;
}

/** Id of a station on the page */
export const stationId = (id: string) => `station-${id}`;

/** Styles for a selected, related or faded station */
export function stateClass(
  course: Course,
  { selected, activeLine }: Pick<MapProps, "selected" | "activeLine">,
): string {
  const names = [`station-${course.status}`];
  if (selected?.id === course.id) names.push("is-selected");
  else if (selected && relatedCourses(selected).includes(course))
    names.push("is-related");
  if (activeLine && !course.lines.includes(activeLine))
    names.push("is-dimmed");
  return names.join(" ");
}

export const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
