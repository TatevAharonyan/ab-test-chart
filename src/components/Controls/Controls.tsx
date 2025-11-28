/** @format */

import React, { useMemo } from "react";
import { Variation } from "../../types";
import styles from "./Controls.module.css";
import { useThemeClass } from "../../hooks/useThemeClass";

interface ControlsProps {
  variations: Variation[];
  selectedVariations: string[];
  onVariationToggle: (variationId: string) => void;
  viewType: "day" | "week";
  onViewTypeChange: (type: "day" | "week") => void;
  lineType: "line" | "smooth" | "area";
  onLineTypeChange: (type: "line" | "smooth" | "area") => void;
  theme: "light" | "dark";
  onThemeToggle: () => void;
  onExport: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  variations,
  selectedVariations,
  onVariationToggle,
  viewType,
  onViewTypeChange,
  lineType,
  onLineTypeChange,
  theme,
  onThemeToggle,
  onExport,
}) => {
  // Use a hook to generate the theme class
  const controlsClass = useThemeClass(styles.controls, theme, styles.dark);

  // Using a hook for the theme button text
  const themeButtonText = useMemo(
    () => `Switch to ${theme === "light" ? "Dark" : "Light"}`,
    [theme]
  );

  // Function to get the variation name by ID
  const getVariationName = (id: string): string => {
    if (id === "0") return "Original";
    const variation = variations.find((v) => v.id === parseInt(id));
    return variation?.name || `Variation ${id}`;
  };

  // Get all variation IDs from the data (including Original with id '0')
  const allVariationIds = [
    "0",
    ...variations.filter((v) => v.id).map((v) => v.id!.toString()),
  ];

  // Function for checking if a button is active
  const isButtonActive = (buttonType: string, currentType: string): boolean =>
    buttonType === currentType;

  return (
    <div className={controlsClass}>
      <div className={styles.controlGroup}>
        <h3>Variations</h3>
        <div className={styles.variationsList}>
          {allVariationIds.map((id) => (
            <label key={id} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={selectedVariations.includes(id)}
                onChange={() => onVariationToggle(id)}
                disabled={
                  selectedVariations.length === 1 &&
                  selectedVariations[0] === id
                }
              />
              {getVariationName(id)}
            </label>
          ))}
        </div>
      </div>

      <div className={styles.controlGroup}>
        <h3>View Type</h3>
        <div className={styles.buttonGroup}>
          <button
            className={isButtonActive("day", viewType) ? styles.active : ""}
            onClick={() => onViewTypeChange("day")}
          >
            Day
          </button>
          <button
            className={isButtonActive("week", viewType) ? styles.active : ""}
            onClick={() => onViewTypeChange("week")}
          >
            Week
          </button>
        </div>
      </div>

      <div className={styles.controlGroup}>
        <h3>Line Style</h3>
        <div className={styles.buttonGroup}>
          <button
            className={isButtonActive("line", lineType) ? styles.active : ""}
            onClick={() => onLineTypeChange("line")}
          >
            Line
          </button>
          <button
            className={isButtonActive("smooth", lineType) ? styles.active : ""}
            onClick={() => onLineTypeChange("smooth")}
          >
            Smooth
          </button>
          <button
            className={isButtonActive("area", lineType) ? styles.active : ""}
            onClick={() => onLineTypeChange("area")}
          >
            Area
          </button>
        </div>
      </div>

      <div className={styles.controlGroup}>
        <h3>Theme</h3>
        <button onClick={onThemeToggle}>{themeButtonText}</button>
      </div>

      <div className={styles.controlGroup}>
        <h3>Export</h3>
        <button onClick={onExport}>Export as PNG</button>
      </div>
    </div>
  );
};

export default Controls;
