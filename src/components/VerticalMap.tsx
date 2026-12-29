// Phone map, with time running top to bottom
import { useEffect, useState } from "react";
import { lines } from "../data/lines.ts";
import { termLabel } from "../data/lookup.ts";
import { LINE_GAP, lineColor } from "../map/geometry.ts";
import {
  linesWidth,
  STOP_HEIGHT,
  TERM_HEIGHT,
  termStops,
  termTop,
  verticalHeight,
  verticalPath,
  verticalStops,
} from "../map/vertical.ts";
import { LineBadge } from "./LineBadge.tsx";
import {
  scrollBehavior,
  stateClass,
  stationId,
  type MapProps,
} from "./mapState.ts";

const RADIUS = 7.5;

const isPlanned = (term: (typeof termStops)[number]) =>
  term.courses.some((course) => course.status === "planned");
const firstPlanned = termStops.find(isPlanned);
// Lines are dashed from the first planned semester
const plannedY = firstPlanned ? termTop(firstPlanned.id) : verticalHeight;

export function VerticalMap({ selected, activeLine, onSelect }: MapProps) {
  // The station under the pointer
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Scroll to the selected station
  useEffect(() => {
    if (!selected) return;
    const stop = document.getElementById(stationId(selected.id));
    if (!stop) return;
    const { top, bottom } = stop.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight * 0.45)
      window.scrollBy({
        top: top - window.innerHeight * 0.2,
        behavior: scrollBehavior(),
      });
  }, [selected]);

  const drawOrder = [...lines].sort(
    (a, b) => Number(a.id === activeLine) - Number(b.id === activeLine),
  );

  return (
    <div className="stops">
      <svg
        className="stops-lines"
        width={linesWidth}
        height={verticalHeight}
        aria-hidden="true"
      >
        <defs>
          <clipPath id="completed-rows">
            <rect width={linesWidth} height={plannedY} />
          </clipPath>
          <clipPath id="planned-rows">
            <rect
              y={plannedY}
              width={linesWidth}
              height={verticalHeight - plannedY}
            />
          </clipPath>
        </defs>
        {drawOrder.map((line) => {
          const path = verticalPath(line);
          const isDimmed = activeLine !== null && activeLine !== line.id;
          return (
            <g
              key={line.id}
              className={isDimmed ? "route is-dimmed" : "route"}
              style={{ stroke: lineColor(line.id) }}
            >
              <path d={path} clipPath="url(#completed-rows)" />
              <path
                className="route-planned"
                d={path}
                clipPath="url(#planned-rows)"
              />
            </g>
          );
        })}
        {verticalStops.map(({ course, x, y }) => {
          const halfWidth =
            RADIUS + (course.lines.length > 1 ? LINE_GAP / 2 : 0);
          return (
            <g
              key={course.id}
              className={`stop-mark ${stateClass(course, { selected, activeLine })} ${hoveredId === course.id ? "is-hovered" : ""}`}
            >
              <rect
                className="station-mark"
                x={x - halfWidth}
                y={y - RADIUS}
                width={halfWidth * 2}
                height={RADIUS * 2}
                rx={RADIUS}
              />
            </g>
          );
        })}
      </svg>

      {termStops.map((term) => (
        <section key={term.id} aria-labelledby={`term-${term.id}`}>
          <h2
            id={`term-${term.id}`}
            className="stops-term"
            style={{ height: TERM_HEIGHT, paddingLeft: linesWidth }}
          >
            {term.label}
            {isPlanned(term) && <span>Planned</span>}
          </h2>
          <ol>
            {term.courses.map((course) => {
              const state = stateClass(course, { selected, activeLine });
              return (
                <li key={course.id} style={{ height: STOP_HEIGHT }}>
                  <button
                    type="button"
                    id={stationId(course.id)}
                    className="stop"
                    style={{ paddingLeft: linesWidth }}
                    aria-pressed={selected?.id === course.id}
                    aria-label={`${course.code}, ${course.name}, ${termLabel(course)}`}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse")
                        setHoveredId(course.id);
                    }}
                    onPointerLeave={() => setHoveredId(null)}
                    onClick={() => onSelect(course.id)}
                  >
                    <span className={`stop-label ${state}`}>
                      {course.shortName ?? course.name}
                      <span className="stop-lines">
                        {lines
                          .filter((line) => course.lines.includes(line.id))
                          .map((line) => (
                            <LineBadge key={line.id} line={line} small />
                          ))}
                        {state.includes("is-related") && (
                          <span className="stop-related">Related</span>
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
