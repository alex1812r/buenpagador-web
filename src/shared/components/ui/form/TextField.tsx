"use client";

import React from "react";
import { cn } from "@/shared/utils/tailwind.utils";

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: "default" | "glass";
  fullWidth?: boolean;
}

const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({ 
    className,
    label,
    error,
    helperText,
    variant = "default",
    fullWidth = true,
    id,
    ...props 
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    const baseStyles = "w-full px-4 py-3 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400/50 transition-all";
    
    const variants = {
      default: "bg-white/10 backdrop-blur-sm border border-white/20",
      glass: "glass border border-white/20"
    };

    const inputClasses = cn(
      baseStyles,
      variants[variant],
      error && "border-red-400 focus:ring-red-400 focus:border-red-400/50",
      fullWidth && "w-full",
      className
    );

    return (
      <div className={cn("space-y-2", fullWidth && "w-full")}>
        {label && (
          <label 
            htmlFor={inputId} 
            className="block text-white/80 font-medium"
          >
            {label}
          </label>
        )}
        
        <input
          id={inputId}
          ref={ref}
          className={inputClasses}
          {...props}
        />
        
        {error && (
          <p className="text-red-400 text-sm">
            {error}
          </p>
        )}
        
        {helperText && !error && (
          <p className="text-white/60 text-sm">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

TextField.displayName = "TextField";

export default TextField;

