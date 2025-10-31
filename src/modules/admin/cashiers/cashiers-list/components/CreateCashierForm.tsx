"use client";

import { DialogBase } from "@/shared/components/ui";
import CashiersForm from "./CashiersForm";
import { TCashier } from "../../cashiers.types";

export type CreateCashierFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: TCashier) => void;
};

export default function CreateCashierForm({ isOpen, onClose, onCreate }: CreateCashierFormProps) {
  const handleSubmit = (data: TCashier) => {
    onCreate(data);
    onClose();
  };

  return (
    <DialogBase open={isOpen} onClose={onClose}>
      <div className="glass-strong rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Crear Cajera</h2>
        <CashiersForm onSubmit={handleSubmit} onCancel={onClose} />
      </div>
    </DialogBase>
  );
}

