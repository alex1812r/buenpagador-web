"use client";

import { DialogBase } from "@/shared/components/ui";
import UsersForm from "./UsersForm";
import { TUser } from "../../users.types";

export type CreateUserFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: TUser) => void;
};

export default function CreateUserForm({ isOpen, onClose, onCreate }: CreateUserFormProps) {
  const handleSubmit = (data: TUser) => {
    onCreate(data);
    onClose();
  };

  return (
    <DialogBase open={isOpen} onClose={onClose}>
      <div className="glass-strong rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Crear Usuario</h2>
        <UsersForm onSubmit={handleSubmit} onCancel={onClose} />
      </div>
    </DialogBase>
  );
}

