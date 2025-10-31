"use client";

import { TableBase, type ColumnProps, Badge } from "@/shared/components/ui";
import { TBet } from "../../bets.types";
import BetsListActions from "./BetsListActions";

export type BetsListProps = {
  data: TBet[];
  onEdit?: (bet: TBet) => void;
  onDelete?: (bet: TBet) => void;
  onView?: (bet: TBet) => void;
};

export default function BetsList({ data, onEdit, onDelete, onView }: BetsListProps) {
  const columns: ColumnProps<TBet>[] = [
    { title: "Usuario", key: "user" },
    { title: "Juego", key: "game" },
    {
      title: "Monto",
      key: "amount",
      render: (row) => <span className="text-white">${row.amount.toFixed(2)}</span>,
    },
    {
      title: "Estado",
      key: "status",
      render: (row) => (
        <Badge
          color={
            row.status === "won" ? "green" : row.status === "lost" ? "red" : "gray"
          }
        >
          {row.status === "won" ? "Ganada" : row.status === "lost" ? "Perdida" : "Pendiente"}
        </Badge>
      ),
    },
    {
      title: "Acciones",
      key: "id",
      render: (row) => (
        <BetsListActions
          onView={onView ? () => onView(row) : undefined}
          onEdit={onEdit ? () => onEdit(row) : undefined}
          onDelete={onDelete ? () => onDelete(row) : undefined}
        />
      ),
    },
  ];

  return <TableBase columns={columns} data={data} />;
}

