import { TextField, FormSelect } from "@/shared/components/ui";

export default function AgenciesFilter() {
  return (
    <div className="flex flex-col md:flex-row gap-2 md:items-center">
      <div className="flex-1">
        <TextField placeholder="Buscar..." className="w-full" />
      </div>
      <div className="flex gap-2 w-full md:w-auto">
        <FormSelect defaultValue="" className="min-w-40">
          <option value="" className="bg-[#0c0c0c]">Estado</option>
          <option value="active" className="bg-[#0c0c0c]">Activa</option>
          <option value="inactive" className="bg-[#0c0c0c]">Inactiva</option>
        </FormSelect>
        <FormSelect defaultValue="" className="min-w-40">
          <option value="" className="bg-[#0c0c0c]">Ciudad</option>
          <option value="caracas" className="bg-[#0c0c0c]">Caracas</option>
          <option value="maracaibo" className="bg-[#0c0c0c]">Maracaibo</option>
        </FormSelect>
      </div>
    </div>
  );
}

