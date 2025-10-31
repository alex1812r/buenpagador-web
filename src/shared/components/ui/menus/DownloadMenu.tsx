"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { Button } from "../";
import { cn } from "@/shared/utils/tailwind.utils";

export type DownloadMenuOption = {
  key: string;
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
};

export type DownloadMenuProps = {
  options: DownloadMenuOption[];
  buttonAriaLabel?: string;
  buttonClassName?: string;
  align?: "left" | "right";
};

export default function DownloadMenu({
  options,
  buttonAriaLabel = "Descargar",
  buttonClassName,
  align = "left",
}: DownloadMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        buttonRef.current &&
        menuRef.current &&
        !buttonRef.current.contains(event.target as Node) &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleOptionClick = (option: DownloadMenuOption) => {
    option.onClick();
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={buttonRef}>
      <Button
        variant="secondary"
        size="md"
        onClick={() => setIsOpen((v) => !v)}
        className={cn("flex items-center gap-2", buttonClassName)}
        aria-label={buttonAriaLabel}
      >
        <Download className="w-4 h-4" />
          DESCARGAR
      </Button>

      {isOpen && (
        <div
          ref={menuRef}
          className={cn(
            "absolute z-[100] mt-2 rounded-xl shadow-lg min-w-[160px] border border-white/20 bg-black/60",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          <div className="glass-strong rounded-xl overflow-hidden">
            {options.map((option, index) => (
              <button
                key={option.key}
                onClick={() => handleOptionClick(option)}
                className={cn(
                  "w-full px-4 py-2 text-left text-sm flex items-center gap-2 transition-colors cursor-pointer text-white hover:bg-white/10",
                  index === 0 ? "rounded-t-xl" : "",
                  index === options.length - 1 ? "rounded-b-xl" : ""
                )}
              >
                {option.icon}
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

