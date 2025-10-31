"use client";

import { useState } from "react";
import { Button, ConfirmDialog, DownloadMenu } from "@/shared/components/ui";
import { CashiersList, CashiersFilter, CreateCashierForm, EditCashierForm } from "./components";
import { TCashier } from "../cashiers.types";

const mockData: TCashier[] = [
  { id: "c1", name: "María Pérez", username: "mperez", agency: "Agencia Centro", status: "active" },
  { id: "c2", name: "Luis Gómez", username: "lgomez", agency: "Agencia Norte", status: "suspended" },
];

export default function CashiersListView() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCashier, setEditingCashier] = useState<TCashier | null>(null);
  const [deletingCashier, setDeletingCashier] = useState<TCashier | null>(null);
  const [togglingCashier, setTogglingCashier] = useState<TCashier | null>(null);

  const handleCreate = (data: TCashier) => {
    console.log("Creating:", data);
    // TODO: implement create logic
  };

  const handleUpdate = (data: TCashier) => {
    console.log("Updating:", data);
    // TODO: implement update logic
  };

  const handleEdit = (cashier: TCashier) => {
    setEditingCashier(cashier);
  };

  const handleDelete = (cashier: TCashier) => {
    console.log("Deleting:", cashier);
    // TODO: implement delete logic
  };

  const handleToggleStatusConfirm = () => {
    if (togglingCashier) {
      console.log("Toggling status:", togglingCashier);
      // TODO: implement toggle status logic
      setTogglingCashier(null);
    }
  };

  const handleDownloadAll = () => {
    console.log("Downloading all cashiers");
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
          <h1 className="text-2xl font-bold text-white">Cajeras</h1>
          <p className="text-white/60">Gestión de cajeras.</p>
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
            + Crear Cajera
          </Button>
        </div>
      </div>

      <CashiersFilter />
      <CashiersList 
        data={mockData}
        onEdit={handleEdit}
        onDelete={(cashier) => setDeletingCashier(cashier)}
        onToggleStatus={(cashier) => setTogglingCashier(cashier)}
      />

      <CreateCashierForm
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreate}
      />

      {editingCashier && (
        <EditCashierForm
          isOpen={!!editingCashier}
          onClose={() => setEditingCashier(null)}
          onUpdate={handleUpdate}
          cashier={editingCashier}
        />
      )}

      <ConfirmDialog
        open={!!deletingCashier}
        onClose={() => setDeletingCashier(null)}
        title="Eliminar cajera"
        description="Esta acción no se puede deshacer. ¿Deseas continuar?"
        confirmText="Eliminar"
        cancelText="Cancelar"
        onConfirm={() => {
          if (deletingCashier) {
            handleDelete(deletingCashier);
          }
        }}
      />

      <ConfirmDialog
        open={!!togglingCashier}
        onClose={() => setTogglingCashier(null)}
        title={togglingCashier?.status === "active" ? "Suspender cajera" : "Activar cajera"}
        description={`¿Estás seguro de que deseas ${togglingCashier?.status === "active" ? "suspender" : "activar"} a la cajera "${togglingCashier?.name}"?`}
        confirmText={togglingCashier?.status === "active" ? "Suspender" : "Activar"}
        cancelText="Cancelar"
        onConfirm={handleToggleStatusConfirm}
      />
    </div>
  );
}

