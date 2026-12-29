// Desktop map, with time running left to right
import { useEffect, useRef } from "react";
import { courses } from "../data/courses.ts";
import type { LineId } from "../data/types.ts";
import { lines } from "../data/lines.ts";
import { relatedCourses } from "../data/lookup.ts";
import {
  height,
  lineColor,
  lineEnds,
  linePath,
  linkPath,
  stationPoint,
  termBands,
  width,
} from "../map/geometry.ts";
import { scrollBehavior, stateClass, type MapProps } from "./mapState.ts";
import { Station } from "./Station.tsx";

// Lines are dashed from the first planned semester
const plannedTerms = new Set(
  courses.filter((c) => c.status === "planned").flatMap((c) => c.terms),
);
const plannedX =
  termBands.find((term) => plannedTerms.has(term.id))?.x1 ?? width;

export function SubwayMap({ selected, activeLine, onSelect }: MapProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll to the selected station
  useEffect(() => {
    const scroller = scrollRef.current;
    if (!selected || !scroller) return;
    const x = stationPoint(selected)[0] - scroller.scrollLeft;
    if (x < 80 || x > scroller.clientWidth - 80)
      scroller.scrollTo({
        left: stationPoint(selected)[0] - scroller.clientWidth / 2,
        behavior: scrollBehavior(),
      });
  }, [selected]);

  const isDimmed = (id: LineId) => activeLine !== null && activeLine !== id;
  // Draw the highlighted line on top
  const drawOrder = [...lines].sort(
    (a, b) => Number(a.id === activeLine) - Number(b.id === activeLine),
  );

  return (
    <div
      ref={scrollRef}
      className="map-scroll"
      tabIndex={0}
      role="region"
      aria-label="Course map, scrolls sideways"
    >
      <svg
        className="map"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="group"
        aria-label={`Subway map of ${courses.length} courses on ${lines.length} subject lines, from ${termBands[0].label} to ${termBands.at(-1)!.label}`}
      >
        <defs>
          <clipPath id="completed-area">
            <rect width={plannedX} height={height} />
          </clipPath>
          <clipPath id="planned-area">
            <rect x={plannedX} width={width - plannedX} height={height} />
          </clipPath>
        </defs>

        {termBands.map((term, index) => (
          <g key={term.id}>
            {index > 0 && (
              <line
                className="term-divider"
                x1={term.x1}
                x2={term.x1}
                y1={12}
                y2={height - 12}
              />
            )}
            <text className="term-label" x={term.x1 + 12} y={28}>
              {term.label}
            </text>
            {plannedTerms.has(term.id) && (
              <text className="term-note" x={term.x1 + 12} y={44}>
                Planned
              </text>
            )}
          </g>
        ))}

        {drawOrder.map((line) => {
          const path = linePath(line);
          return (
            <g
              key={line.id}
              className={isDimmed(line.id) ? "route is-dimmed" : "route"}
              style={{ stroke: lineColor(line.id) }}
            >
              <path d={path} clipPath="url(#completed-area)" />
              <path
                className="route-planned"
                d={path}
                clipPath="url(#planned-area)"
              />
              {lineEnds(line).map(({ from, to }, index) => (
                <path key={index} d={`M${from}L${to}`} />
              ))}
            </g>
          );
        })}

        {selected &&
          relatedCourses(selected).map((other) => {
            const path = linkPath(selected, other);
            return (
              <g key={other.id}>
                <path className="related-link-outline" d={path} />
                <path className="related-link" d={path} />
              </g>
            );
          })}

        {courses.map((course) => (
          <Station
            key={course.id}
            course={course}
            className={stateClass(course, { selected, activeLine })}
            isSelected={selected?.id === course.id}
            onSelect={onSelect}
          />
        ))}

        {lines.flatMap((line) =>
          lineEnds(line).map(({ to: [x, y] }, index) => (
            <g
              key={`${line.id}-${index}`}
              className={isDimmed(line.id) ? "route is-dimmed" : undefined}
              transform={`translate(${x} ${y})`}
            >
              <circle
                className="badge"
                r={10.5}
                style={{ stroke: lineColor(line.id) }}
              />
              <text className="badge-letter" textAnchor="middle" y={4}>
                {line.letter}
              </text>
            </g>
          )),
        )}
      </svg>
    </div>
  );
}
