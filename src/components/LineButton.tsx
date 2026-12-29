// Button that highlights a line on the map
import type { Line, LineId } from "../data/types.ts";
import { LineBadge } from "./LineBadge.tsx";

interface Props {
  line: Line;
  activeLine: LineId | null;
  onToggle: (id: LineId) => void;
}

export function LineButton({ line, activeLine, onToggle }: Props) {
  return (
    <button
      type="button"
      className="line-button"
      aria-pressed={activeLine === line.id}
      onClick={() => onToggle(line.id)}
    >
      <LineBadge line={line} />
      {line.name}
    </button>
  );
}
