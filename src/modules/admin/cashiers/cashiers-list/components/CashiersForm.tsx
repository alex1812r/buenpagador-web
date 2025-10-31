"use client";

import { TextField, FormSelect, Button } from "@/shared/components/ui";
import { TCashier } from "../../cashiers.types";

export type CashiersFormProps = {
  onSubmit: (data: TCashier) => void;
  initialData?: TCashier;
  onCancel?: () => void;
};

export default function CashiersForm({ onSubmit, initialData, onCancel }: CashiersFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: TCashier = {
      id: initialData?.id || "",
      name: formData.get("name") as string,
      username: formData.get("username") as string,
      agency: formData.get("agency") as string,
      status: (formData.get("status") as "active" | "suspended") || "active",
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
        placeholder="Nombre de la cajera"
        required
      />

      <TextField
        label="Usuario"
        name="username"
        type="text"
        defaultValue={initialData?.username || ""}
        placeholder="Nombre de usuario"
        required
      />

      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          Agencia
        </label>
        <FormSelect name="agency" defaultValue={initialData?.agency || ""} required>
          <option value="" className="bg-[#0c0c0c]">
            Seleccione...
          </option>
          <option value="Agencia Centro" className="bg-[#0c0c0c]">
            Agencia Centro
          </option>
          <option value="Agencia Norte" className="bg-[#0c0c0c]">
            Agencia Norte
          </option>
        </FormSelect>
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          Estado
        </label>
        <FormSelect name="status" defaultValue={initialData?.status || "active"}>
          <option value="active" className="bg-[#0c0c0c]">
            Activa
          </option>
          <option value="suspended" className="bg-[#0c0c0c]">
            Suspendida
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

