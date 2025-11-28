<!-- @format -->

# A/B Test Conversion Rate Chart

Interactive line chart for visualizing A/B test statistics with conversion rate analysis.

## 🚀 Live Demo

[View on GitHub Pages](https://TatevAharonyan.github.io/ab-test-chart)

## 📊 Project Overview

An interactive dashboard for A/B test analysis that visualizes conversion rates across different variations. Features a responsive line chart with day/week view toggling, variation selection, and theme customization.

## ✨ Features

### Core Features

- 📈 **Conversion Rate Visualization** - Line chart displaying (conversions / visits) \* 100
- 🔄 **Day/Week Toggle** - Switch between daily and weekly aggregated views
- 🎯 **Variations Selector** - Choose which variations to display (minimum one always selected)
- 📱 **Responsive Design** - Optimized for screens between 671px - 1300px
- ℹ️ **Interactive Tooltip** - Detailed hover information with vertical reference line
- ⚡ **Auto-scaling Axes** - Automatic axis adjustment when toggling variations
- 📊 **Percentage Display** - All values shown as percentages

### Bonus Features

- 🎨 **Line Styles** - Toggle between Line, Smooth, and Area chart types
- 🌙 **Theme Toggle** - Light/Dark theme support
- 📤 **Export PNG** - Export chart as PNG image
- 🔍 **Zoom** - Zoom and reset zoom functionality

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Charts**: Recharts
- **Styling**: CSS Modules
- **Export**: HTML2Canvas
- **Deployment**: GitHub Pages

## 📥 Installation & Setup

1. **Clone the repository**:

```bash
git clone https://github.com/TatevAharonyan/ab-test-chart.git
cd ab-test-chart
```

2. **Install dependencies:**:

```bash
npm start
```

Open http://localhost:3000 to view it in the browser.
