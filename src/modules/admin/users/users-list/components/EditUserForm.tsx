"use client";

import { DialogBase } from "@/shared/components/ui";
import UsersForm from "./UsersForm";
import { TUser } from "../../users.types";

export type EditUserFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (data: TUser) => void;
  user: TUser;
};

export default function EditUserForm({ isOpen, onClose, onUpdate, user }: EditUserFormProps) {
  const handleSubmit = (data: TUser) => {
    onUpdate(data);
    onClose();
  };

  return (
    <DialogBase open={isOpen} onClose={onClose}>
      <div className="glass-strong rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Editar Usuario</h2>
        <UsersForm onSubmit={handleSubmit} initialData={user} onCancel={onClose} />
      </div>
    </DialogBase>
  );
}

