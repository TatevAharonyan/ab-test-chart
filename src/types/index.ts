/** @format */

export interface Variation {
  id?: number;
  name: string;
}

// Update interfaces to allow missing data
export interface DailyData {
  date: string;
  visits: { [variationId: string]: number | undefined };
  conversions: { [variationId: string]: number | undefined };
}

export interface AggregatedData {
  period: string;
  visits: { [variationId: string]: number };
  conversions: { [variationId: string]: number };
  conversionRate: { [variationId: string]: number };
}

// Other types remain unchanged
export interface TestData {
  variations: Variation[];
  data: DailyData[];
}

export interface ChartProps {
  data: AggregatedData[];
  selectedVariations: string[];
  lineType: "line" | "smooth" | "area";
  theme: "light" | "dark";
  zoomEnabled?: boolean;
}

export interface ControlsProps {
  variations: Variation[];
  selectedVariations: string[];
  onVariationToggle: (variationId: string) => void;
  viewType: "day" | "week";
  onViewTypeChange: (type: "day" | "week") => void;
  lineType: "line" | "smooth" | "area";
  onLineTypeChange: (type: "line" | "smooth" | "area") => void;
  theme: "light" | "dark";
  onThemeToggle: () => void;
}
