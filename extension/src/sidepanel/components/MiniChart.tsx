import React from "react";
import { PricePoint } from "../types/quote";

interface MiniChartProps {
  history: PricePoint[];
  isPositive: boolean;
}

export const MiniChart: React.FC<MiniChartProps> = ({
  history,
  isPositive,
}) => {
  if (!history || history.length < 2) {
    return (
      <div className="h-8 flex items-center justify-center text-xs text-slate-400 dark:text-slate-500">
        No chart data
      </div>
    );
  }

  const width = 120;
  const height = 32;
  const padding = 2; // small padding to prevent clipping

  const closes = history.map((h) => h.close);
  const min = Math.min(...closes);
  const max = Math.max(...closes);
  const range = max - min;

  // Generate SVG points
  const points = history.map((point, index) => {
    const x = padding + (index / (history.length - 1)) * (width - padding * 2);
    // In SVG, Y coordinate goes down, so we subtract from height
    const y =
      range === 0
        ? height / 2
        : height -
          padding -
          ((point.close - min) / range) * (height - padding * 2);
    return { x, y };
  });

  const pathD = points.reduce((acc, point, index) => {
    return (
      acc +
      `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)} `
    );
  }, "");

  // For visual area gradient under the line
  const areaD =
    pathD +
    `L ${points[points.length - 1].x.toFixed(1)} ${height} ` +
    `L ${points[0].x.toFixed(1)} ${height} Z`;

  const strokeColor = isPositive ? "#10b981" : "#f43f5e"; // emerald-500 / rose-500

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`grad-${isPositive}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.2" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      {/* Area under the path */}
      <path d={areaD} fill={`url(#grad-${isPositive})`} stroke="none" />
      {/* Sparkline path */}
      <path
        d={pathD}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Accent dot on the last point */}
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1].x}
          cy={points[points.length - 1].y}
          r="2"
          fill={strokeColor}
        />
      )}
    </svg>
  );
};
