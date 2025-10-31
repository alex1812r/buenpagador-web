"use client";

import { TextField, FormSelect, Button } from "@/shared/components/ui";
import { TUser } from "../../users.types";

export type UsersFormProps = {
  onSubmit: (data: TUser) => void;
  initialData?: TUser;
  onCancel?: () => void;
};

export default function UsersForm({ onSubmit, initialData, onCancel }: UsersFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: TUser = {
      id: initialData?.id || "",
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      role: (formData.get("role") as TUser["role"]) || "user",
      status: (formData.get("status") as "active" | "inactive") || "active",
    };
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextField
        label="Nombre"
        name="name"
        type="text"
        defaultValue={initialData?.name || ""}
        placeholder="Nombre del usuario"
        required
      />

      <TextField
        label="Correo electrónico"
        name="email"
        type="email"
        defaultValue={initialData?.email || ""}
        placeholder="correo@ejemplo.com"
        required
      />

      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          Rol
        </label>
        <FormSelect name="role" defaultValue={initialData?.role || "user"} required>
          <option value="user" className="bg-[#0c0c0c]">Usuario</option>
          <option value="admin" className="bg-[#0c0c0c]">Admin</option>
          <option value="agent" className="bg-[#0c0c0c]">Agente</option>
          <option value="cashier" className="bg-[#0c0c0c]">Cajera</option>
        </FormSelect>
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          Estado
        </label>
        <FormSelect name="status" defaultValue={initialData?.status || "active"}>
          <option value="active" className="bg-[#0c0c0c]">
            Activo
          </option>
          <option value="inactive" className="bg-[#0c0c0c]">
            Inactivo
          </option>
        </FormSelect>
      </div>

      <div className="flex gap-2 justify-end">
        {onCancel && (
          <Button type="button" onClick={onCancel} variant="nav">
            Cancelar
          </Button>
        )}
        <Button type="submit" variant="primary">
          {initialData ? "Actualizar" : "Crear"}
        </Button>
      </div>
    </form>
  );
}

