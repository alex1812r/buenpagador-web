"use client";

import { DialogBase } from "@/shared/components/ui";
import CashiersForm from "./CashiersForm";
import { TCashier } from "../../cashiers.types";

export type EditCashierFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (data: TCashier) => void;
  cashier: TCashier;
};

export default function EditCashierForm({ isOpen, onClose, onUpdate, cashier }: EditCashierFormProps) {
  const handleSubmit = (data: TCashier) => {
    onUpdate(data);
    onClose();
  };

  return (
    <DialogBase open={isOpen} onClose={onClose}>
      <div className="glass-strong rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Editar Cajera</h2>
        <CashiersForm onSubmit={handleSubmit} initialData={cashier} onCancel={onClose} />
      </div>
    </DialogBase>
  );
}

