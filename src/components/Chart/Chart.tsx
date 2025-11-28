/** @format */

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
} from "recharts";
import { AggregatedData, Variation } from "../../types";
import styles from "./Chart.module.css";
import { useThemeColors } from "../../hooks/useThemeColors";

interface ChartComponentProps {
  data: AggregatedData[];
  selectedVariations: string[];
  variations: Variation[];
  lineType: "line" | "smooth" | "area";
  theme: "light" | "dark";
}

// Colors for light and dark themes
const COLOR_PALETTES = {
  light: ["#8884d8", "#4142EF", "#46464F", "#FF8346", "#8dd1e1"],
  dark: ["#9FA8EE", "#6C63FF", "#A5A5B8", "#FFA578", "#A8E6CF"],
};

const ChartComponent: React.FC<ChartComponentProps> = ({
  data,
  selectedVariations,
  variations,
  lineType,
  theme,
}) => {
  // Get all colors for the current theme
  const themeColors = useThemeColors(theme);

  // Get line colors based on the theme
  const colors = COLOR_PALETTES[theme];

  // Formatting data for Recharts
  const chartData = data.map((item) => {
    const dataPoint: any = { period: item.period };

    selectedVariations.forEach((variationId) => {
      dataPoint[`${variationId}_rate`] = item.conversionRate[variationId] || 0;
      dataPoint[`${variationId}_visits`] = item.visits[variationId] || 0;
      dataPoint[`${variationId}_conversions`] =
        item.conversions[variationId] || 0;
    });

    return dataPoint;
  });

  // Date formatting as in the hover layout
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString("en-US", { month: "short" });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          className={`${styles.tooltip} ${theme === "dark" ? styles.dark : ""}`}
        >
          <h3 className={styles.tooltipTitle}>{formatDate(label)}</h3>
          {selectedVariations.map((variationId, index) => {
            const rate = payload.find(
              (p: any) => p.dataKey === `${variationId}_rate`
            );
            const visits = payload.find(
              (p: any) => p.dataKey === `${variationId}_visits`
            );
            const conversions = payload.find(
              (p: any) => p.dataKey === `${variationId}_conversions`
            );

            if (!rate) return null;

            return (
              <div key={variationId} className={styles.tooltipItem}>
                <span
                  className={styles.colorIndicator}
                  style={{ backgroundColor: colors[index % colors.length] }}
                />
                <span className={styles.variationName}>
                  {getVariationName(variations, variationId)}:
                </span>
                <span className={styles.tooltipValue}>
                  {rate.value?.toFixed(2)}%
                </span>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  // Get the variation name
  const getVariationName = (variations: Variation[], id: string): string => {
    if (id === "0") return "Original";
    const variation = variations.find((v) => v.id === parseInt(id));
    return variation?.name || `Variation ${id}`;
  };

  // RenderLine function - full implementation
  const renderLine = (variationId: string, index: number) => {
    const commonProps = {
      dataKey: `${variationId}_rate`,
      name: getVariationName(variations, variationId),
      stroke: colors[index % colors.length],
      strokeWidth: 2,
      dot: { r: 3, strokeWidth: 2, fill: colors[index % colors.length] },
      activeDot: {
        r: 6,
        stroke: colors[index % colors.length],
        strokeWidth: 2,
        fill: "#fff",
      },
      connectNulls: true,
    };

    switch (lineType) {
      case "smooth":
        return <Line key={variationId} {...commonProps} type="monotone" />;
      case "area":
        return (
          <Area
            key={variationId}
            {...commonProps}
            fill={colors[index % colors.length]}
            fillOpacity={0.3}
            stroke={colors[index % colors.length]}
            type="monotone"
          />
        );
      default: // 'line'
        return <Line key={variationId} {...commonProps} type="linear" />;
    }
  };

  // Custom legend for better display
  const renderLegend = (props: any) => {
    const { payload } = props;

    return (
      <div className={styles.legend}>
        {payload.map((entry: any, index: number) => (
          <div key={`item-${index}`} className={styles.legendItem}>
            <span
              className={styles.legendColor}
              style={{ backgroundColor: entry.color }}
            />
            <span className={styles.legendText}>{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div
      className={`${styles.chartContainer} ${
        theme === "dark" ? styles.dark : ""
      }`}
    >
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={themeColors.grid} />
          <XAxis
            dataKey="period"
            tick={{ fontSize: 12, fill: themeColors.text }}
            angle={-45}
            textAnchor="end"
            height={80}
            stroke={themeColors.axis}
          />
          <YAxis
            tickFormatter={(value) => `${value.toFixed(1)}%`}
            domain={[0, "dataMax + 2"]}
            tick={{ fontSize: 12, fill: themeColors.text }}
            stroke={themeColors.axis}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
          {selectedVariations.map((variationId, index) =>
            renderLine(variationId, index)
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartComponent;
