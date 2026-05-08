"use client";

import { mockLabels } from "@/lib/mock-data";

interface LabelBadgeProps {
  name: string;
}

export function LabelBadge({ name }: LabelBadgeProps) {
  const labelDef = mockLabels.find((l) => l.name === name);
  const color = labelDef?.color || "8b949e";

  // Calculate text color based on background brightness
  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  const textColor = brightness > 128 ? "#1f2328" : "#ffffff";

  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full whitespace-nowrap"
      style={{
        backgroundColor: `#${color}`,
        color: textColor,
      }}
    >
      {name}
    </span>
  );
}
