/** @format */

import { DailyData, AggregatedData, Variation, TestData } from "../types";

// Update the conversion rate calculation function to handle undefined
export const calculateConversionRate = (
  conversions: number | undefined,
  visits: number | undefined
): number => {
  if (!visits || visits === 0) return 0;
  const conv = conversions || 0;
  return (conv / visits) * 100;
};

// Update the week grouping function
export const groupByWeek = (data: DailyData[]): AggregatedData[] => {
  const weeklyData: { [weekKey: string]: AggregatedData } = {};

  data.forEach((daily) => {
    const date = new Date(daily.date);
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - date.getDay());

    const weekKey = weekStart.toISOString().split("T")[0];

    if (!weeklyData[weekKey]) {
      weeklyData[weekKey] = {
        period: weekKey,
        visits: {},
        conversions: {},
        conversionRate: {},
      };
    }

    // We process all possible variations
    Object.keys(daily.visits).forEach((variationId) => {
      const visits = daily.visits[variationId] || 0;
      const conversions = daily.conversions[variationId] || 0;

      weeklyData[weekKey].visits[variationId] =
        (weeklyData[weekKey].visits[variationId] || 0) + visits;
      weeklyData[weekKey].conversions[variationId] =
        (weeklyData[weekKey].conversions[variationId] || 0) + conversions;

      // Recalculate the conversion rate for the week
      weeklyData[weekKey].conversionRate[variationId] = calculateConversionRate(
        weeklyData[weekKey].conversions[variationId],
        weeklyData[weekKey].visits[variationId]
      );
    });
  });

  return Object.values(weeklyData).sort((a, b) =>
    a.period.localeCompare(b.period)
  );
};

// Update the daily data preparation function
export const prepareDailyData = (data: DailyData[]): AggregatedData[] => {
  return data.map((daily) => ({
    period: daily.date,
    visits: Object.keys(daily.visits).reduce((acc, variationId) => {
      acc[variationId] = daily.visits[variationId] || 0;
      return acc;
    }, {} as { [key: string]: number }),
    conversions: Object.keys(daily.conversions).reduce((acc, variationId) => {
      acc[variationId] = daily.conversions[variationId] || 0;
      return acc;
    }, {} as { [key: string]: number }),
    conversionRate: Object.keys(daily.visits).reduce((acc, variationId) => {
      acc[variationId] = calculateConversionRate(
        daily.conversions[variationId],
        daily.visits[variationId]
      );
      return acc;
    }, {} as { [key: string]: number }),
  }));
};

// Get all variation IDs from the data
export const getAllVariationIds = (data: TestData): string[] => {
  const ids = new Set<string>();

  data.data.forEach((daily) => {
    Object.keys(daily.visits).forEach((id) => ids.add(id));
    Object.keys(daily.conversions).forEach((id) => ids.add(id));
  });

  return Array.from(ids);
};

// Getting the variation name by ID
export const getVariationName = (
  variations: Variation[],
  id: string
): string => {
  if (id === "0") return "Original";

  const variation = variations.find((v) => v.id === parseInt(id));
  return variation?.name || `Variation ${id}`;
};
