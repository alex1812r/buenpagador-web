"use client";

import { Edit, Trash2, Power } from "lucide-react";
import { ActionsMenu } from "@/shared/components/ui";

export type CashiersListActionsProps = {
  onEdit: () => void;
  onDelete: () => void;
  onToggleStatus?: () => void;
  currentStatus?: "active" | "suspended";
};

export default function CashiersListActions({
  onEdit,
  onDelete,
  onToggleStatus,
  currentStatus,
}: CashiersListActionsProps) {
  const items = [
    {
      key: "edit",
      label: "Editar",
      icon: <Edit className="w-4 h-4" />,
      onClick: onEdit,
    },
    ...(onToggleStatus
      ? [
          {
            key: "toggle",
            label: currentStatus === "active" ? "Suspender" : "Activar",
            icon: <Power className="w-4 h-4" />,
            onClick: onToggleStatus,
          },
        ]
      : []),
    {
      key: "delete",
      label: "Eliminar",
      icon: <Trash2 className="w-4 h-4" />,
      color: "red" as const,
      onClick: onDelete,
    },
  ];

  return <ActionsMenu items={items} />;
}

