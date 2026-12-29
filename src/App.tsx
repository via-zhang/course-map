// The page: header, map and course details
import { useCallback, useEffect, useState } from "react";
import type { LineId } from "./data/types.ts";
import { courseById } from "./data/lookup.ts";
import { DetailsPanel } from "./components/DetailsPanel.tsx";
import { Legend } from "./components/Legend.tsx";
import { stationId } from "./components/mapState.ts";
import { SubwayMap } from "./components/SubwayMap.tsx";
import { VerticalMap } from "./components/VerticalMap.tsx";
import { ThemeButton } from "./components/ThemeButton.tsx";
import { useMediaQuery } from "./useMediaQuery.ts";

export function App() {
  const isWide = useMediaQuery("(min-width: 900px)");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeLine, setActiveLine] = useState<LineId | null>(null);
  const selected = selectedId ? courseById.get(selectedId)! : null;

  const select = (id: string) => {
    setSelectedId(id);
    if (activeLine && !courseById.get(id)!.lines.includes(activeLine))
      setActiveLine(null);
  };

  const toggleLine = (id: LineId) =>
    setActiveLine((current) => (current === id ? null : id));

  const close = useCallback(() => {
    if (!selectedId) return;
    document
      .getElementById(stationId(selectedId))
      ?.focus({ preventScroll: true });
    setSelectedId(null);
  }, [selectedId]);

  // Escape closes the details or clears the highlighted line
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (selectedId) close();
      else setActiveLine(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId, close]);

  const mapProps = { selected, activeLine, onSelect: select };
  const details = selected && (
    <DetailsPanel
      course={selected}
      layout={isWide ? "side" : "sheet"}
      activeLine={activeLine}
      onToggleLine={toggleLine}
      onSelect={select}
      onClose={close}
    />
  );

  return (
    <main>
      <header>
        <div className="title-row">
          <h1>Course Map</h1>
          <ThemeButton />
        </div>
        <p>
          Olivia Zhang, B.Sc in Geography and Data Science | Courses taken at the University
          of Florida visualized as a subway map
        </p>
        <Legend activeLine={activeLine} onToggleLine={toggleLine} />
      </header>
      {isWide ? (
        <div className="map-area">
          <SubwayMap {...mapProps} />
          {details}
        </div>
      ) : (
        <>
          <VerticalMap {...mapProps} />
          {details}
        </>
      )}
    </main>
  );
}
