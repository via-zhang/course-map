// Card with the details of the selected course
import { useEffect, useRef } from "react";
import type { Course, LineId } from "../data/types.ts";
import { lines } from "../data/lines.ts";
import { relatedCourses, termLabel } from "../data/lookup.ts";
import { LineButton } from "./LineButton.tsx";

interface Props {
  course: Course;
  layout: "side" | "sheet";
  activeLine: LineId | null;
  onToggleLine: (id: LineId) => void;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function DetailsPanel({
  course,
  layout,
  activeLine,
  onToggleLine,
  onSelect,
  onClose,
}: Props) {
  const panelRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move to the top of the panel when the course changes
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [course]);

  const related = relatedCourses(course);

  return (
    <aside
      ref={panelRef}
      className={`details details-${layout}`}
      aria-label="Course details"
    >
      <div className="details-top">
        <div>
          <p className="details-meta">
            <strong>{course.code}</strong> · {termLabel(course)}
            {course.status === "planned" && " · Planned"}
          </p>
          <h2 ref={headingRef} tabIndex={-1}>
            {course.name}
          </h2>
        </div>
        <button
          type="button"
          className="close-button"
          aria-label="Close details"
          onClick={onClose}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M2 2l12 12M14 2L2 14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <ul className="details-lines" aria-label="Lines">
        {lines
          .filter((line) => course.lines.includes(line.id))
          .map((line) => (
            <li key={line.id}>
              <LineButton
                line={line}
                activeLine={activeLine}
                onToggle={onToggleLine}
              />
            </li>
          ))}
      </ul>

      {course.description && (
        <p className="details-description">{course.description}</p>
      )}

      {course.links && course.links.length > 0 && (
        <ul className="details-links">
          {course.links.map((link) => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      {course.skills && course.skills.length > 0 && (
        <>
          <h3>Skills gained</h3>
          <ul className="skills">
            {course.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </>
      )}

      {related.length > 0 && (
        <>
          <h3>Related courses</h3>
          <ul>
            {related.map((other) => (
              <li key={other.id}>
                <button
                  type="button"
                  className="related-button"
                  onClick={() => onSelect(other.id)}
                >
                  {other.name}
                  <span>
                    {other.code} · {termLabel(other)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  );
}
