"use client";

import { TextField, FormSelect } from "@/shared/components/ui";

export default function BetsFilter() {
  return (
    <div className="flex flex-col md:flex-row gap-2 md:items-center">
      <div className="flex-1">
        <TextField placeholder="Buscar..." className="w-full" />
      </div>
      <div className="flex gap-2 w-full md:w-auto">
        <FormSelect defaultValue="" className="min-w-40">
          <option value="" className="bg-[#0c0c0c]">Estado</option>
          <option value="pending" className="bg-[#0c0c0c]">Pendiente</option>
          <option value="won" className="bg-[#0c0c0c]">Ganada</option>
          <option value="lost" className="bg-[#0c0c0c]">Perdida</option>
        </FormSelect>
        <FormSelect defaultValue="" className="min-w-40">
          <option value="" className="bg-[#0c0c0c]">Juego</option>
          <option value="animalitos" className="bg-[#0c0c0c]">Animalitos</option>
          <option value="tripleta" className="bg-[#0c0c0c]">Tripleta</option>
        </FormSelect>
      </div>
    </div>
  );
}

