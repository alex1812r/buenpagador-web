"use client";

import { Edit, Trash2, Power } from "lucide-react";
import { ActionsMenu } from "@/shared/components/ui";

export type AgenciesListActionsProps = {
  onEdit: () => void;
  onDelete: () => void;
  onToggleStatus: () => void;
  currentStatus: "active" | "inactive";
};

export default function AgenciesListActions({
  onEdit,
  onDelete,
  onToggleStatus,
  currentStatus,
}: AgenciesListActionsProps) {
  return (
    <ActionsMenu
      items={[
        {
          key: "edit",
          label: "Editar",
          icon: <Edit className="w-4 h-4" />,
          onClick: onEdit,
        },
        {
          key: "toggle",
          label: currentStatus === "active" ? "Desactivar" : "Activar",
          icon: <Power className="w-4 h-4" />,
          onClick: onToggleStatus,
        },
        {
          key: "delete",
          label: "Eliminar",
          icon: <Trash2 className="w-4 h-4" />,
          color: "red",
          onClick: onDelete,
        },
      ]}
    />
  );
}
