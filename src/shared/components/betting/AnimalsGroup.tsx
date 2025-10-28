import { animals } from "@/shared/data";
import React, { useState } from "react";
import AnimalItem from "./AnimalItem";
import { TAnimal } from "./betting.types";

export type TAnimalsGroupProps = {
  selectedAnimalsMap: Record<string, boolean>;
  onToggleAnimal: (animal: TAnimal) => void;
};

export default function AnimalsGroup({ selectedAnimalsMap, onToggleAnimal }: TAnimalsGroupProps) {
    return (
    <div className="grid grid-cols-8 gap-3">
      {animals.map((animal) => (
        <AnimalItem
          key={animal.number}
          animal={animal}
          isSelected={selectedAnimalsMap[animal.number] || false}
          onToggle={() => onToggleAnimal(animal)}
        />
      ))}
    </div>
  );
}
