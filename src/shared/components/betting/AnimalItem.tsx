import React from "react";
import type { TAnimal } from "./betting.types";

type TAnimalItemProps = {
  animal: TAnimal;
  isSelected: boolean;
  onToggle: () => void;
};

export default function AnimalItem({
  animal,
  isSelected,
  onToggle,
}: TAnimalItemProps) {
  return (
    <button
      onClick={onToggle}
      className={`relative rounded-2xl p-2 transition-all duration-200 cursor-pointer ${
        isSelected
          ? "bg-gradient-to-br from-green-500 to-green-600 scale-105 shadow-lg shadow-green-500/50"
          : "glass hover:bg-white/10"
      }`}
    >
      <div className="absolute top-1 right-1 bg-black/60 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
        {animal.number}
      </div>
      <div className="text-xl mb-1">{animal.emoji}</div>
      <div className="text-xs font-semibold text-white truncate">
        {animal.name}
      </div>
      {isSelected && (
        <div className="absolute top-1 left-1 bg-yellow-400 rounded-full w-6 h-6 flex items-center justify-center">
          <svg
            className="w-4 h-4 text-black"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}
    </button>
  );
}

