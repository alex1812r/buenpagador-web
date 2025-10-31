"use client";

import { DialogBase } from "@/shared/components/ui";
import BetsForm from "./BetsForm";
import { TBet } from "../../bets.types";

export type CreateBetFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: TBet) => void;
};

export default function CreateBetForm({ isOpen, onClose, onCreate }: CreateBetFormProps) {
  const handleSubmit = (data: TBet) => {
    onCreate(data);
    onClose();
  };

  return (
    <DialogBase open={isOpen} onClose={onClose}>
      <div className="glass-strong rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Crear Apuesta</h2>
        <BetsForm onSubmit={handleSubmit} onCancel={onClose} />
      </div>
    </DialogBase>
  );
}

