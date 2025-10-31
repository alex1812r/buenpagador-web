import React from "react";

export type FormSelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  selectClassName?: string;
};

export default function FormSelect({ selectClassName = "", className = "", children, ...props }: FormSelectProps) {
  return (
    <select
      {...props}
      className={`w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400/50 transition-all disabled:opacity-50 ${className} ${selectClassName}`}
    >
      {children}
    </select>
  );
}


