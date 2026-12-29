// Key to the lines and station symbols
import type { LineId } from "../data/types.ts";
import { lines } from "../data/lines.ts";
import { LineButton } from "./LineButton.tsx";

interface Props {
  activeLine: LineId | null;
  onToggleLine: (id: LineId) => void;
}

export function Legend({ activeLine, onToggleLine }: Props) {
  return (
    <ul className="legend" aria-label="Map legend">
      {lines.map((line) => (
        <li key={line.id}>
          <LineButton
            line={line}
            activeLine={activeLine}
            onToggle={onToggleLine}
          />
        </li>
      ))}
      <li className="legend-key">
        <span className="legend-interchange" aria-hidden="true" />
        On two lines
      </li>
      <li className="legend-key">
        <span className="legend-planned" aria-hidden="true" />
        Planned
      </li>
    </ul>
  );
}
