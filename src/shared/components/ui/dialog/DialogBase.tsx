"use client";

import React, { useEffect } from "react";
import { cn } from "@/shared/utils/tailwind.utils";

type TSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

const sizeClasses: Record<TSize, string> = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  "2xl": "sm:max-w-2xl",
  full: "sm:max-w-[98vw]",
};

type TDialogBaseProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  size?: TSize;
  className?: string;
};

export default function DialogBase({
  open,
  onClose,
  children,
  size = "md",
  className,
}: TDialogBaseProps) {

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close dialog on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md animate-in fade-in-0 h-screen w-screen"
        onClick={() => onClose()}
      />

      {/* Dialog Content */}
      <div
        className={cn(
          "fixed top-[50%] left-[50%] z-50 w-full max-w-[calc(100%-2rem)] max-h-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] duration-200 animate-in fade-in-0 zoom-in-95",
          sizeClasses[size],
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >

        {/* Content */}
        {children}
      </div>
    </>
  );
}
