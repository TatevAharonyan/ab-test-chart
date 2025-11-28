/** @format */

// App.tsx
import React, { useState, useMemo, useRef, useEffect } from "react";
import "./styles/App.css";
import ChartComponent from "./components/Chart/Chart";
import Controls from "./components/Controls/Controls";
import { TestData, AggregatedData } from "./types/index";
import {
  groupByWeek,
  prepareDailyData,
  getAllVariationIds,
} from "./utils/dataProcessor";
import testData from "./data/data.json";
import { exportToPNG } from "./utils/exportUtils";

const App: React.FC = () => {
  // Loading data
  const data: TestData = testData;

  // States (corrected syntax):
  const [selectedVariations, setSelectedVariations] = useState<string[]>(["0"]);
  const [viewType, setViewType] = useState<"day" | "week">("day");
  const [lineType, setLineType] = useState<"line" | "smooth" | "area">("line");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // useRef for export
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Get all variation IDs (fixed by useMemo):
  const allVariationIds = useMemo(() => getAllVariationIds(data), [data]);

  // Variation switching handler (fixed function):
  const handleVariationToggle = (variationId: string) => {
    setSelectedVariations((prev) => {
      if (prev.includes(variationId)) {
        // We don't allow the last variation to be removed
        if (prev.length === 1) return prev;
        return prev.filter((id) => id !== variationId);
      } else {
        return [...prev, variationId];
      }
    });
  };

  // Preparing data depending on viewType
  const chartData: AggregatedData[] = useMemo(() => {
    if (viewType === "week") {
      return groupByWeek(data.data);
    }
    return prepareDailyData(data.data);
  }, [viewType, data.data]);

  // Theme change handler
  const handleThemeToggle = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // PNG export handler
  const handleExport = async () => {
    if (chartRef.current) {
      await exportToPNG(chartRef.current, "ab-test-chart.png");
    }
  };

  return (
    <div className={`app ${theme}`}>
      <header className="app-header">
        <h1>A/B Test Conversion Rates</h1>
      </header>
      <main className="app-main">
        <Controls
          variations={data.variations}
          selectedVariations={selectedVariations}
          onVariationToggle={handleVariationToggle}
          viewType={viewType}
          onViewTypeChange={setViewType}
          lineType={lineType}
          onLineTypeChange={setLineType}
          theme={theme}
          onThemeToggle={handleThemeToggle}
          onExport={handleExport}
        />
        <div ref={chartRef}>
          <ChartComponent
            data={chartData}
            selectedVariations={selectedVariations}
            variations={data.variations}
            lineType={lineType}
            theme={theme}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
