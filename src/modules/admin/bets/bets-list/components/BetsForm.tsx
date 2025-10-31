"use client";

import { TextField, FormSelect, Button } from "@/shared/components/ui";
import { TBet } from "../../bets.types";

export type BetsFormProps = {
  onSubmit: (data: TBet) => void;
  initialData?: TBet;
  onCancel?: () => void;
};

export default function BetsForm({ onSubmit, initialData, onCancel }: BetsFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: TBet = {
      id: initialData?.id || "",
      user: formData.get("user") as string,
      game: formData.get("game") as string,
      amount: parseFloat(formData.get("amount") as string) || 0,
      status: (formData.get("status") as TBet["status"]) || "pending",
    };
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextField
        label="Usuario"
        name="user"
        type="text"
        defaultValue={initialData?.user || ""}
        placeholder="Nombre del usuario"
        required
      />

      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          Juego
        </label>
        <FormSelect name="game" defaultValue={initialData?.game || ""} required>
          <option value="" className="bg-[#0c0c0c]">
            Seleccione...
          </option>
          <option value="Animalitos" className="bg-[#0c0c0c]">
            Animalitos
          </option>
          <option value="Tripleta" className="bg-[#0c0c0c]">
            Tripleta
          </option>
        </FormSelect>
      </div>

      <TextField
        label="Monto"
        name="amount"
        type="number"
        step="0.01"
        min="0"
        defaultValue={initialData?.amount || ""}
        placeholder="0.00"
        required
      />

      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          Estado
        </label>
        <FormSelect name="status" defaultValue={initialData?.status || "pending"}>
          <option value="pending" className="bg-[#0c0c0c]">
            Pendiente
          </option>
          <option value="won" className="bg-[#0c0c0c]">
            Ganada
          </option>
          <option value="lost" className="bg-[#0c0c0c]">
            Perdida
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

