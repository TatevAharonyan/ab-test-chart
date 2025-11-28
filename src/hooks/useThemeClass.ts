/** @format */

import { useMemo } from "react";

// * Hook for generating CSS classes depending on the theme
export const useThemeClass = (
  baseClass: string,
  theme: "light" | "dark",
  darkClass: string = "dark"
): string => {
  return useMemo(() => {
    return theme === "dark" ? `${baseClass} ${darkClass}` : baseClass;
  }, [baseClass, theme, darkClass]);
};
