import { TableBase, type ColumnProps, FormInput, FormSelect } from "@/shared/components/ui";

type Agency = {
  id: string;
  name: string;
  code: string;
  city: string;
  status: "active" | "inactive";
};

const mockData: Agency[] = [
  { id: "a1", name: "Agencia Centro", code: "AG-001", city: "Caracas", status: "active" },
  { id: "a2", name: "Agencia Norte", code: "AG-002", city: "Maracaibo", status: "inactive" },
];

const columns: ColumnProps<Agency>[] = [
  { title: "Nombre", key: "name" },
  { title: "Código", key: "code" },
  { title: "Ciudad", key: "city" },
  {
    title: "Estado",
    key: "status",
    render: (row) => (
      <span className={row.status === "active" ? "text-green-400 font-medium" : "text-white/60"}>
        {row.status === "active" ? "Activa" : "Inactiva"}
      </span>
    ),
  },
];

export default function AgenciesView() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Agencias</h1>
        <p className="text-white/60">Gestión de agencias.</p>
      </div>
      <div className="flex flex-col md:flex-row gap-2 md:items-center">
        <div className="flex-1">
          <FormInput placeholder="Buscar..." className="w-full" />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <FormSelect defaultValue="" className="min-w-40">
            <option value="" className="bg-[#0c0c0c]">Estado</option>
            <option value="active" className="bg-[#0c0c0c]">Activa</option>
            <option value="inactive" className="bg-[#0c0c0c]">Inactiva</option>
          </FormSelect>
          <FormSelect defaultValue="" className="min-w-40">
            <option value="" className="bg-[#0c0c0c]">Ciudad</option>
            <option value="caracas" className="bg-[#0c0c0c]">Caracas</option>
            <option value="maracaibo" className="bg-[#0c0c0c]">Maracaibo</option>
          </FormSelect>
        </div>
      </div>
      <TableBase columns={columns} data={mockData} />
    </div>
  );
}


