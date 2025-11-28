/** @format */

import { useMemo } from "react";

export interface ThemeColors {
  axis: string;
  grid: string;
  text: string;
  background: string;
  tooltipBackground: string;
  tooltipBorder: string;
}

export const useThemeColors = (theme: "light" | "dark"): ThemeColors => {
  return useMemo(() => {
    if (theme === "dark") {
      return {
        axis: "#fff",
        grid: "#444",
        text: "#fff",
        background: "#1e1e1e",
        tooltipBackground: "#2d2d2d",
        tooltipBorder: "#444",
      };
    }

    return {
      axis: "#333",
      grid: "#eee",
      text: "#333",
      background: "#ffffff",
      tooltipBackground: "#ffffff",
      tooltipBorder: "#ccc",
    };
  }, [theme]);
};
