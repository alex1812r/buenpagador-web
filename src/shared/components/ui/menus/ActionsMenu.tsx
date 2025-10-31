"use client";

import React, { useEffect, useRef, useState } from "react";
import { MoreVertical } from "lucide-react";
import { Button } from "../";
import { cn } from "@/shared/utils/tailwind.utils";

export type ActionsMenuItem = {
  key: string;
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  color?: "default" | "red" | "yellow" | "green" | "blue" | "custom";
  className?: string;
};

export type ActionsMenuProps = {
  items: ActionsMenuItem[];
  buttonAriaLabel?: string;
  buttonClassName?: string;
  align?: "left" | "right";
};

export default function ActionsMenu({
  items,
  buttonAriaLabel = "Abrir acciones",
  buttonClassName = "w-8 h-8 p-0",
  align = "right",
}: ActionsMenuProps) {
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

  const handleItemClick = (item: ActionsMenuItem) => {
    item.onClick();
    setIsOpen(false);
  };

  const getItemClasses = (item: ActionsMenuItem) => {
    if (item.color === "red") {
      return "text-red-400 hover:bg-red-400/10";
    }
    if (item.color === "yellow") {
      return "text-yellow-400 hover:bg-yellow-400/10";
    }
    if (item.color === "green") {
      return "text-green-400 hover:bg-green-400/10";
    }
    if (item.color === "blue") {
      return "text-blue-400 hover:bg-blue-400/10";
    }
    if (item.color === "custom" && item.className) {
      return item.className;
    }
    return "text-white hover:bg-white/10";
  };

  return (
    <>
      <div ref={buttonRef} className="relative">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen((v) => !v)}
          className={buttonClassName}
          aria-label={buttonAriaLabel}
        >
          <MoreVertical className="w-4 h-4" />
        </Button>
      </div>

      {isOpen && (
        <div
          ref={menuRef}
          className={cn(
            "absolute z-[100] mt-2 rounded-xl shadow-lg min-w-[160px] border border-white/20 bg-black/60",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          <div className="glass-strong rounded-xl overflow-hidden">
            {items.map((item, index) => (
              <button
                key={item.key}
                onClick={() => handleItemClick(item)}
                className={cn(
                  "w-full px-4 py-2 text-left text-sm flex items-center gap-2 transition-colors cursor-pointer",
                  getItemClasses(item),
                  index === 0 ? "rounded-t-xl" : "",
                  index === items.length - 1 ? "rounded-b-xl" : ""
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Confirmation is handled by the parent using ConfirmDialog when needed */}
    </>
  );
}
