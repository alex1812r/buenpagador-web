"use client";

import { TextField, FormSelect } from "@/shared/components/ui";

export default function UsersFilter() {
  return (
    <div className="flex flex-col md:flex-row gap-2 md:items-center">
      <div className="flex-1">
        <TextField placeholder="Buscar..." className="w-full" />
      </div>
      <div className="flex gap-2 w-full md:w-auto">
        <FormSelect defaultValue="" className="min-w-40">
          <option value="" className="bg-[#0c0c0c]">Rol</option>
          <option value="admin" className="bg-[#0c0c0c]">Admin</option>
          <option value="user" className="bg-[#0c0c0c]">Usuario</option>
          <option value="cashier" className="bg-[#0c0c0c]">Cajera</option>
          <option value="agent" className="bg-[#0c0c0c]">Agente</option>
        </FormSelect>
        <FormSelect defaultValue="" className="min-w-40">
          <option value="" className="bg-[#0c0c0c]">Estado</option>
          <option value="active" className="bg-[#0c0c0c]">Activo</option>
          <option value="inactive" className="bg-[#0c0c0c]">Inactivo</option>
        </FormSelect>
      </div>
    </div>
  );
}

