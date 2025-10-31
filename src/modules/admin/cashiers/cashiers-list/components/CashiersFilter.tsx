"use client";

import { TextField, FormSelect } from "@/shared/components/ui";

export default function CashiersFilter() {
  return (
    <div className="flex flex-col md:flex-row gap-2 md:items-center">
      <div className="flex-1">
        <TextField placeholder="Buscar..." className="w-full" />
      </div>
      <div className="flex gap-2 w-full md:w-auto">
        <FormSelect defaultValue="" className="min-w-40">
          <option value="" className="bg-[#0c0c0c]">Estado</option>
          <option value="active" className="bg-[#0c0c0c]">Activa</option>
          <option value="suspended" className="bg-[#0c0c0c]">Suspendida</option>
        </FormSelect>
        <FormSelect defaultValue="" className="min-w-40">
          <option value="" className="bg-[#0c0c0c]">Agencia</option>
          <option value="centro" className="bg-[#0c0c0c]">Agencia Centro</option>
          <option value="norte" className="bg-[#0c0c0c]">Agencia Norte</option>
        </FormSelect>
      </div>
    </div>
  );
}

