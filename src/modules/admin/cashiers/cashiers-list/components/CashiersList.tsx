"use client";

import { TableBase, type ColumnProps, Badge } from "@/shared/components/ui";
import { TCashier } from "../../cashiers.types";
import CashiersListActions from "./CashiersListActions";

export type CashiersListProps = {
  data: TCashier[];
  onEdit: (cashier: TCashier) => void;
  onDelete: (cashier: TCashier) => void;
  onToggleStatus?: (cashier: TCashier) => void;
};

export default function CashiersList({ data, onEdit, onDelete, onToggleStatus }: CashiersListProps) {
  const columns: ColumnProps<TCashier>[] = [
    { title: "Nombre", key: "name" },
    { title: "Usuario", key: "username" },
    { title: "Agencia", key: "agency" },
    {
      title: "Estado",
      key: "status",
      render: (row) => (
        <Badge color={row.status === "active" ? "green" : "yellow"}>
          {row.status === "active" ? "Activa" : "Suspendida"}
        </Badge>
      ),
    },
    {
      title: "Acciones",
      key: "id",
      render: (row) => (
        <CashiersListActions
          onEdit={() => onEdit(row)}
          onDelete={() => onDelete(row)}
          onToggleStatus={onToggleStatus ? () => onToggleStatus(row) : undefined}
          currentStatus={row.status}
        />
      ),
    },
  ];

  return <TableBase columns={columns} data={data} />;
}

