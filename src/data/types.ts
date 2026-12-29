// The shape of the course data
export type LineId = "environment" | "gis" | "ai" | "math" | "programming";

export interface Term {
  /** For example, "2024-fall" */
  id: string;
  label: string;
  /** Number of columns on the map */
  slots: number;
}

export interface Line {
  id: LineId;
  name: string;
  /** Letter on the line's badge */
  letter: string;
  /** First column of the line */
  start: number;
  /** Row of the line in each column, counted from the top */
  rows: number[];
  /** Position of the badges next to the first and last stations */
  startBadge: [x: number, y: number];
  endBadge: [x: number, y: number];
}

export interface Course {
  /** Unique name for the course */
  id: string;
  code: string;
  name: string;
  /** Shorter name for the map */
  shortName?: string;
  /** Semesters when the course was taken */
  terms: string[];
  status: "completed" | "planned";
  /** One line, or two for an interchange */
  lines: LineId[];
  description?: string;
  /** Skills gained */
  skills?: string[];
  links?: { label: string; url: string }[];
  /** Ids of similar courses */
  related?: string[];
  /** Column and row on the map */
  position: { slot: number; row: number };
}
