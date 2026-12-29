// Circle with the letter of a line
import type { Line } from "../data/types.ts";
import { lineColor } from "../map/geometry.ts";

export function LineBadge({ line, small }: { line: Line; small?: boolean }) {
  return (
    <span
      className={small ? "line-badge line-badge-small" : "line-badge"}
      style={{ borderColor: lineColor(line.id) }}
      aria-hidden="true"
    >
      {line.letter}
    </span>
  );
}
