import React, { useMemo, useState } from "react";
import { DialogBase, Button } from "../ui";
import BettingForm from "./BettingForm";
import AnimalsGroup from "./AnimalsGroup";
import { TAnimal } from "./betting.types";

export type TBettingDialogProps = {
  open: boolean;
  onClose: () => void;
};
export default function BettingDialog({ open, onClose }: TBettingDialogProps) {
  const [selectedAnimals, setSelectedAnimals] = useState<TAnimal[]>([]);

  const selectedAnimalsMap = useMemo(() => {
    return selectedAnimals.reduce((acc: Record<string, boolean>, animal: TAnimal) => {
      acc[animal.number] = true;
      return acc;
    }, {} as Record<string, boolean>) || {};
  }, [selectedAnimals]);

  const handleSelectAnimal = (animal: TAnimal) => {
    if (selectedAnimalsMap[animal.number]) {
      setSelectedAnimals((prev) => prev.filter((a) => a.number !== animal.number));
    } else {
      setSelectedAnimals((prev) => [...prev, animal]);
    }
  };

  return (
    <DialogBase open={open} onClose={onClose} size="full">
      <div className="relative px-4  pt-12 pb-6 flex flex-row gap-4 bg-[#0c0c0c] border-white/10 rounded-lg">
        {/* Botón de cerrar */}
        
        <Button
          variant="icon"
          size="sm"
          onClick={onClose}
          className="absolute top-2 right-2 z-10 w-8 h-8 text-white/60 hover:text-white hover:bg-white/10"
          elevate={false}
        >
          ×
        </Button>
        
        <div className="w-[340px]">
          <BettingForm selectedAnimals={selectedAnimals} />
        </div>
        <div className="flex-1 overflow-auto px-5 max-h-[calc(100vh-100px)]">
          <AnimalsGroup selectedAnimalsMap={selectedAnimalsMap} onToggleAnimal={handleSelectAnimal} />
        </div>
      </div>
    </DialogBase>
  );
}
