import React from "react";

export type FormInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  inputClassName?: string;
};

export default function FormInput({ inputClassName = "", className = "", ...props }: FormInputProps) {
  return (
    <input
      {...props}
      className={`w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-yellow-400 disabled:opacity-50 ${className} ${inputClassName}`}
    />
  );
}


