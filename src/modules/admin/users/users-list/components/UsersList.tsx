"use client";

import { TableBase, type ColumnProps, Badge } from "@/shared/components/ui";
import { TUser } from "../../users.types";
import UsersListActions from "./UsersListActions";

export type UsersListProps = {
  data: TUser[];
  onEdit: (user: TUser) => void;
  onDelete: (user: TUser) => void;
  onToggleStatus?: (user: TUser) => void;
};

export default function UsersList({ data, onEdit, onDelete, onToggleStatus }: UsersListProps) {
  const columns: ColumnProps<TUser>[] = [
    { title: "Nombre", key: "name" },
    { title: "Correo", key: "email" },
    {
      title: "Rol",
      key: "role",
      render: (row) => (
        <Badge color={row.role === "admin" ? "yellow" : "gray"}>
          <span className="capitalize">{row.role}</span>
        </Badge>
      ),
    },
    {
      title: "Acciones",
      key: "id",
      render: (row) => (
        <UsersListActions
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

