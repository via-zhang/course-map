// Helpers for finding courses and semesters
import type { Course } from "./types.ts";
import { courses } from "./courses.ts";
import { terms } from "./terms.ts";

export const courseById = new Map(
  courses.map((course) => [course.id, course]),
);

/** Courses similar to this one */
export const relatedCourses = (course: Course): Course[] =>
  courses.filter(
    (other) =>
      course.related?.includes(other.id) || other.related?.includes(course.id),
  );

export const termLabel = (course: Course): string =>
  course.terms
    .map((id) => terms.find((term) => term.id === id)!.label)
    .join(" and ");
