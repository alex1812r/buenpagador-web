import React from "react";

export type FormSelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  selectClassName?: string;
};

export default function FormSelect({ selectClassName = "", className = "", children, ...props }: FormSelectProps) {
  return (
    <select
      {...props}
      className={`w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-400 disabled:opacity-50 ${className} ${selectClassName}`}
    >
      {children}
    </select>
  );
}


