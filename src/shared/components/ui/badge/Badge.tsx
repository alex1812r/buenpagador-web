import React from "react";

type BadgeColor = "yellow" | "green" | "red" | "blue" | "gray" | "purple" | "orange";

export type BadgeProps = {
  children: React.ReactNode;
  color?: BadgeColor;
  className?: string;
};

const colorClasses: Record<BadgeColor, { bg: string; text: string }> = {
  yellow: { bg: "bg-yellow-400/20", text: "text-yellow-400" },
  green: { bg: "bg-green-400/20", text: "text-green-400" },
  red: { bg: "bg-red-400/20", text: "text-red-400" },
  blue: { bg: "bg-blue-400/20", text: "text-blue-400" },
  gray: { bg: "bg-white/10", text: "text-white/70" },
  purple: { bg: "bg-purple-400/20", text: "text-purple-400" },
  orange: { bg: "bg-orange-400/20", text: "text-orange-400" },
};

export default function Badge({ children, color = "gray", className = "" }: BadgeProps) {
  const c = colorClasses[color];
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg font-mono font-bold ${c.bg} ${c.text} ${className}`}>
      {children}
    </span>
  );
}


