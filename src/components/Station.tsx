// A station and its label on the desktop map
import type { Course } from "../data/types.ts";
import { termLabel } from "../data/lookup.ts";
import { LINE_GAP, SLOT, stationPoint, wrapLabel } from "../map/geometry.ts";
import { stationId } from "./mapState.ts";

const RADIUS = 7.5;
const LEADING = 13.5;

interface Props {
  course: Course;
  className: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function Station({ course, className, isSelected, onSelect }: Props) {
  const [x, y] = stationPoint(course);
  const isInterchange = course.lines.length > 1;
  const halfHeight = RADIUS + (isInterchange ? LINE_GAP / 2 : 0);
  const nameRows = wrapLabel(course.shortName ?? course.name);
  const labelHeight = nameRows.length * LEADING;

  return (
    <g
      id={stationId(course.id)}
      transform={`translate(${x} ${y})`}
      className={`station ${className}`}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`${course.code}, ${course.name}, ${termLabel(course)}`}
      onClick={() => onSelect(course.id)}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onSelect(course.id);
      }}
    >
      {/* Clickable area */}
      <rect
        className="station-target"
        x={-SLOT / 2 + 3}
        y={-halfHeight - 11 - labelHeight}
        width={SLOT - 6}
        height={halfHeight * 2 + labelHeight + 17}
        rx={6}
      />
      <rect
        className="station-mark"
        x={-RADIUS}
        y={-halfHeight}
        width={RADIUS * 2}
        height={halfHeight * 2}
        rx={RADIUS}
      />
      <text className="station-label" textAnchor="middle" >
        {nameRows.map((row, index) => (
          <tspan
            key={index}
            x={0}
            y={-halfHeight - 8 - (nameRows.length - 1 - index) * LEADING}
          >
            {row}
          </tspan>
        ))}
      </text>
    </g>
  );
}
