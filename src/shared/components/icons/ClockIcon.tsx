import React from "react";

interface IconProps {
  color?: string;
  size?: number;
  className?: string;
}

export default function ClockIcon({ color = "currentColor", size = 20, className = "" }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="none"
      stroke={color}
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12,6 12,12 16,14" />
    </svg>
  );
}
