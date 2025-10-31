"use client";

import { DialogBase } from "@/shared/components/ui";
import BetsForm from "./BetsForm";
import { TBet } from "../../bets.types";

export type EditBetFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (data: TBet) => void;
  bet: TBet;
};

export default function EditBetForm({ isOpen, onClose, onUpdate, bet }: EditBetFormProps) {
  const handleSubmit = (data: TBet) => {
    onUpdate(data);
    onClose();
  };

  return (
    <DialogBase open={isOpen} onClose={onClose}>
      <div className="glass-strong rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Editar Apuesta</h2>
        <BetsForm onSubmit={handleSubmit} initialData={bet} onCancel={onClose} />
      </div>
    </DialogBase>
  );
}

