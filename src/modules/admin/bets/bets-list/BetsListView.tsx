"use client";

import { useState } from "react";
import { Button, ConfirmDialog, DownloadMenu } from "@/shared/components/ui";
import { BetsList, BetsFilter, CreateBetForm, EditBetForm } from "./components";
import { TBet } from "../bets.types";

const mockData: TBet[] = [
  { id: "b1", user: "Juan Pérez", game: "Animalitos", amount: 10, status: "pending" },
  { id: "b2", user: "Ana Díaz", game: "Tripleta", amount: 20, status: "won" },
];

export default function BetsListView() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingBet, setEditingBet] = useState<TBet | null>(null);
  const [deletingBet, setDeletingBet] = useState<TBet | null>(null);

  const handleCreate = (data: TBet) => {
    console.log("Creating:", data);
    // TODO: implement create logic
  };

  const handleUpdate = (data: TBet) => {
    console.log("Updating:", data);
    // TODO: implement update logic
  };

  const handleEdit = (bet: TBet) => {
    setEditingBet(bet);
  };

  const handleDelete = (bet: TBet) => {
    console.log("Deleting:", bet);
    // TODO: implement delete logic
  };

  const handleView = (bet: TBet) => {
    console.log("Viewing:", bet);
    // TODO: implement view logic
  };

  const handleDownloadAll = () => {
    console.log("Downloading all bets");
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
          <h1 className="text-2xl font-bold text-white">Apuestas</h1>
          <p className="text-white/60">Gestión de apuestas.</p>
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
            + Crear Apuesta
          </Button>
        </div>
      </div>

      <BetsFilter />
      <BetsList 
        data={mockData}
        onEdit={handleEdit}
        onDelete={(bet) => setDeletingBet(bet)}
        onView={handleView}
      />

      <CreateBetForm
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreate}
      />

      {editingBet && (
        <EditBetForm
          isOpen={!!editingBet}
          onClose={() => setEditingBet(null)}
          onUpdate={handleUpdate}
          bet={editingBet}
        />
      )}

      <ConfirmDialog
        open={!!deletingBet}
        onClose={() => setDeletingBet(null)}
        title="Eliminar apuesta"
        description="Esta acción no se puede deshacer. ¿Deseas continuar?"
        confirmText="Eliminar"
        cancelText="Cancelar"
        onConfirm={() => {
          if (deletingBet) {
            handleDelete(deletingBet);
          }
        }}
      />
    </div>
  );
}

