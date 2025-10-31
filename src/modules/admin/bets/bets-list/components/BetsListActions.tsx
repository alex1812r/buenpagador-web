"use client";

import { Eye, Edit, Trash2 } from "lucide-react";
import { ActionsMenu } from "@/shared/components/ui";

export type BetsListActionsProps = {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

export default function BetsListActions({
  onView,
  onEdit,
  onDelete,
}: BetsListActionsProps) {
  const items = [
    ...(onView
      ? [
          {
            key: "view",
            label: "Ver",
            icon: <Eye className="w-4 h-4" />,
            onClick: onView,
          },
        ]
      : []),
    ...(onEdit
      ? [
          {
            key: "edit",
            label: "Editar",
            icon: <Edit className="w-4 h-4" />,
            onClick: onEdit,
          },
        ]
      : []),
    ...(onDelete
      ? [
          {
            key: "delete",
            label: "Eliminar",
            icon: <Trash2 className="w-4 h-4" />,
            color: "red" as const,
            onClick: onDelete,
          },
        ]
      : []),
  ];

  if (items.length === 0) return null;

  return <ActionsMenu items={items} />;
}

