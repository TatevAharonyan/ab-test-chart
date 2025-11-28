/** @format */

import html2canvas from "html2canvas";

export const exportToPNG = async (
  element: HTMLElement,
  filename: string = "chart.png"
) => {
  try {
    const canvas = await html2canvas(element, {
      backgroundColor: getComputedStyle(element).backgroundColor,
      scale: 2,
    });
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = filename;
    link.click();
  } catch (error) {
    console.error("Error exporting to PNG:", error);
    alert("Error exporting chart to PNG");
  }
};
