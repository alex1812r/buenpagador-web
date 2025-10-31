import { TextField, FormSelect, Button } from "@/shared/components/ui";
import { TAgency } from "../../agencies.types";

export type AgenciesFormProps = {
  onSubmit: (data: TAgency) => void;
  initialData?: TAgency;
  onCancel?: () => void;
};

export default function AgenciesForm({ onSubmit, initialData, onCancel }: AgenciesFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: TAgency = {
      id: initialData?.id || "",
      name: formData.get("name") as string,
      code: formData.get("code") as string,
      city: formData.get("city") as string,
      status: (formData.get("status") as "active" | "inactive") || "active",
    };
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextField
        label="Nombre"
        name="name"
        defaultValue={initialData?.name || ""}
        placeholder="Nombre de la agencia"
        required
      />

      <TextField
        label="Código"
        name="code"
        defaultValue={initialData?.code || ""}
        placeholder="Código de la agencia"
        required
      />

      <div>
        <label className="block text-sm font-semibold text-white mb-2">
          Ciudad
        </label>
        <FormSelect name="city" defaultValue={initialData?.city || ""} required>
          <option value="" className="bg-[#0c0c0c]">
            Seleccione...
          </option>
          <option value="Caracas" className="bg-[#0c0c0c]">
            Caracas
          </option>
          <option value="Maracaibo" className="bg-[#0c0c0c]">
            Maracaibo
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
          <option value="inactive" className="bg-[#0c0c0c]">
            Inactiva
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

