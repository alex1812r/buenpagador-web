import React from "react";

interface IconProps {
  color?: string;
  size?: number;
  className?: string;
}

export default function ChevronLeftIcon({ color = "currentColor", size = 24, className = "" }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      fill="none"
      stroke={color}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 19l-7-7 7-7"
      />
    </svg>
  );
}
