"use client";

import { useState } from "react";
import { Button, ConfirmDialog, DownloadMenu } from "@/shared/components/ui";
import { UsersList, UsersFilter, CreateUserForm, EditUserForm } from "./components";
import { TUser } from "../users.types";

const mockData: TUser[] = [
  { id: "u1", name: "Administrador", email: "admin@bp.com", role: "admin", status: "active" },
  { id: "u2", name: "Juan Pérez", email: "juan@bp.com", role: "user", status: "active" },
];

export default function UsersListView() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<TUser | null>(null);
  const [deletingUser, setDeletingUser] = useState<TUser | null>(null);
  const [togglingUser, setTogglingUser] = useState<TUser | null>(null);

  const handleCreate = (data: TUser) => {
    console.log("Creating:", data);
    // TODO: implement create logic
  };

  const handleUpdate = (data: TUser) => {
    console.log("Updating:", data);
    // TODO: implement update logic
  };

  const handleEdit = (user: TUser) => {
    setEditingUser(user);
  };

  const handleDelete = (user: TUser) => {
    console.log("Deleting:", user);
    // TODO: implement delete logic
  };

  const handleToggleStatusConfirm = () => {
    if (togglingUser) {
      console.log("Toggling status:", togglingUser);
      // TODO: implement toggle status logic
      setTogglingUser(null);
    }
  };

  const handleDownloadAll = () => {
    console.log("Downloading all users");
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
          <h1 className="text-2xl font-bold text-white">Usuarios</h1>
          <p className="text-white/60">Gestión de usuarios.</p>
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
            + Crear Usuario
          </Button>
        </div>
      </div>

      <UsersFilter />
      <UsersList 
        data={mockData}
        onEdit={handleEdit}
        onDelete={(user) => setDeletingUser(user)}
        onToggleStatus={(user) => setTogglingUser(user)}
      />

      <CreateUserForm
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreate}
      />

      {editingUser && (
        <EditUserForm
          isOpen={!!editingUser}
          onClose={() => setEditingUser(null)}
          onUpdate={handleUpdate}
          user={editingUser}
        />
      )}

      <ConfirmDialog
        open={!!deletingUser}
        onClose={() => setDeletingUser(null)}
        title="Eliminar usuario"
        description="Esta acción no se puede deshacer. ¿Deseas continuar?"
        confirmText="Eliminar"
        cancelText="Cancelar"
        onConfirm={() => {
          if (deletingUser) {
            handleDelete(deletingUser);
          }
        }}
      />

      <ConfirmDialog
        open={!!togglingUser}
        onClose={() => setTogglingUser(null)}
        title={togglingUser?.status === "active" ? "Desactivar usuario" : "Activar usuario"}
        description={`¿Estás seguro de que deseas ${togglingUser?.status === "active" ? "desactivar" : "activar"} al usuario "${togglingUser?.name}"?`}
        confirmText={togglingUser?.status === "active" ? "Desactivar" : "Activar"}
        cancelText="Cancelar"
        onConfirm={handleToggleStatusConfirm}
      />
    </div>
  );
}

