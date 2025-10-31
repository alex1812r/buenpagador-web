"use client";

import { useState } from "react";
import { Button, ConfirmDialog, DownloadMenu } from "@/shared/components/ui";
import { AgenciesList, AgenciesFilter, CreateAgencyForm, EditAgencyForm } from "./components";
import { TAgency } from "../agencies.types";

const mockData: TAgency[] = [
  { id: "a1", name: "Agencia Centro", code: "AG-001", city: "Caracas", status: "active" },
  { id: "a2", name: "Agencia Norte", code: "AG-002", city: "Maracaibo", status: "inactive" },
];

export default function AgenciesListView() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingAgency, setEditingAgency] = useState<TAgency | null>(null);
  const [deletingAgency, setDeletingAgency] = useState<TAgency | null>(null);
  const [togglingAgency, setTogglingAgency] = useState<TAgency | null>(null);

  const handleCreate = (data: TAgency) => {
    console.log("Creating:", data);
    // TODO: implement create logic
  };

  const handleUpdate = (data: TAgency) => {
    console.log("Updating:", data);
    // TODO: implement update logic
  };

  const handleEdit = (agency: TAgency) => {
    setEditingAgency(agency);
  };

  const handleDelete = (agency: TAgency) => {
    console.log("Deleting:", agency);
    // TODO: implement delete logic
  };

  const handleToggleStatus = (agency: TAgency) => {
    setTogglingAgency(agency);
  };

  const handleToggleStatusConfirm = () => {
    if (togglingAgency) {
      console.log("Toggling status:", togglingAgency);
      // TODO: implement toggle status logic
      setTogglingAgency(null);
    }
  };

  const handleDownloadAll = () => {
    console.log("Downloading all agencies");
    // TODO: implement download all logic
  };

  const handleDownloadCurrentPage = () => {
    console.log("Downloading current page");
    // TODO: implement download current page logic
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Agencias</h1>
          <p className="text-white/60">Gestión de agencias.</p>
        </div>
        <div className="flex items-center gap-3">
          <DownloadMenu
            options={[
              {
                key: "current-page",
                label: "Página actual",
                onClick: handleDownloadCurrentPage,
              },
              {
                key: "all",
                label: "Todo",
                onClick: handleDownloadAll,
              },
            ]}
            align="right"
          />
          <Button onClick={() => setIsCreateOpen(true)} variant="primary">
            + Crear Agencia
          </Button>
        </div>
      </div>

      <AgenciesFilter />
      <AgenciesList 
        data={mockData}
        onEdit={handleEdit}
        onDelete={(agency) => setDeletingAgency(agency)}
        onToggleStatus={(agency) => setTogglingAgency(agency)}
      />

      <CreateAgencyForm
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreate}
      />

      {editingAgency && (
        <EditAgencyForm
          isOpen={!!editingAgency}
          onClose={() => setEditingAgency(null)}
          onUpdate={handleUpdate}
          agency={editingAgency}
        />
      )}

      <ConfirmDialog
        open={!!deletingAgency}
        onClose={() => setDeletingAgency(null)}
        title="Eliminar agencia"
        description="Esta acción no se puede deshacer. ¿Deseas continuar?"
        confirmText="Eliminar"
        cancelText="Cancelar"
        onConfirm={() => {
          if (deletingAgency) {
            handleDelete(deletingAgency);
          }
        }}
      />

      <ConfirmDialog
        open={!!togglingAgency}
        onClose={() => setTogglingAgency(null)}
        title={togglingAgency?.status === "active" ? "Desactivar agencia" : "Activar agencia"}
        description={`¿Estás seguro de que deseas ${togglingAgency?.status === "active" ? "desactivar" : "activar"} la agencia "${togglingAgency?.name}"?`}
        confirmText={togglingAgency?.status === "active" ? "Desactivar" : "Activar"}
        cancelText="Cancelar"
        onConfirm={handleToggleStatusConfirm}
      />
    </div>
  );
}


