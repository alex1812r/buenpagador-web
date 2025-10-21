"use client";

import React from "react";
import { cn } from "@/shared/utils/tailwind.utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "icon" | "nav";
  size?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
  loading?: boolean;
  elevate?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = "primary", 
    size = "md", 
    fullWidth = false, 
    loading = false,
    elevate = true,
    disabled,
    children, 
    ...props 
  }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      primary: `btn-yellow text-gray-900 hover:bg-yellow-500 focus:ring-yellow-400 ${!elevate ? 'no-elevate' : ''}`,
      secondary: `glass text-white hover:bg-white/10 focus:ring-white/20 ${elevate ? 'hover:transform hover:-translate-y-0.5 hover:shadow-lg' : ''}`,
      ghost: `bg-white/5 text-white hover:bg-white/10 focus:ring-white/20 ${elevate ? 'hover:transform hover:-translate-y-0.5 hover:shadow-lg' : ''}`,
      icon: `glass rounded-full hover:bg-white/10 focus:ring-white/20 ${elevate ? 'hover:transform hover:-translate-y-0.5 hover:shadow-lg' : ''}`,
      nav: `text-white/60 hover:text-white hover:bg-white/5 focus:ring-white/20 ${elevate ? 'hover:transform hover:-translate-y-0.5 hover:shadow-lg' : ''}`
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs rounded-lg",
      md: "px-4 py-2 text-sm rounded-xl",
      lg: "px-6 py-3 text-base rounded-xl",
      xl: "px-8 py-4 text-lg rounded-2xl"
    };

    const widthStyles = fullWidth ? "w-full" : "";

    return (
      <button
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          widthStyles,
          className
        )}
        disabled={disabled || loading}
        ref={ref}
        {...props}
      >
        {loading && (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
