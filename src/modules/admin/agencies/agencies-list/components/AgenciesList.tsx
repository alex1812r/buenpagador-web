import { TableBase, type ColumnProps, Badge } from "@/shared/components/ui";
import { TAgency } from "../../agencies.types";
import AgenciesListActions from "./AgenciesListActions";

export type AgenciesListProps = {
  data: TAgency[];
  onEdit: (agency: TAgency) => void;
  onDelete: (agency: TAgency) => void;
  onToggleStatus: (agency: TAgency) => void;
};

export default function AgenciesList({ data, onEdit, onDelete, onToggleStatus }: AgenciesListProps) {
  const columns: ColumnProps<TAgency>[] = [
    { title: "Nombre", key: "name" },
    { title: "Código", key: "code" },
    { title: "Ciudad", key: "city" },
    {
      title: "Estado",
      key: "status",
      render: (row) => (
        <Badge color={row.status === "active" ? "green" : "gray"}>
          {row.status === "active" ? "Activa" : "Inactiva"}
        </Badge>
      ),
    },
    {
      title: "Acciones",
      key: "id",
      render: (row) => (
        <AgenciesListActions
          onEdit={() => onEdit(row)}
          onDelete={() => onDelete(row)}
          onToggleStatus={() => onToggleStatus(row)}
          currentStatus={row.status}
        />
      ),
    },
  ];

  return <TableBase columns={columns} data={data} />;
}

