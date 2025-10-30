import { TableBase, type ColumnProps, FormInput, FormSelect } from "@/shared/components/ui";

type Cashier = {
  id: string;
  name: string;
  username: string;
  agency: string;
  status: "active" | "suspended";
};

const mockData: Cashier[] = [
  { id: "c1", name: "María Pérez", username: "mperez", agency: "Agencia Centro", status: "active" },
  { id: "c2", name: "Luis Gómez", username: "lgomez", agency: "Agencia Norte", status: "suspended" },
];

const columns: ColumnProps<Cashier>[] = [
  { title: "Nombre", key: "name" },
  { title: "Usuario", key: "username" },
  { title: "Agencia", key: "agency" },
  {
    title: "Estado",
    key: "status",
    render: (row) => (
      <span className={row.status === "active" ? "text-green-400 font-medium" : "text-yellow-400"}>
        {row.status === "active" ? "Activa" : "Suspendida"}
      </span>
    ),
  },
];

export default function CashiersView() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Cajeras</h1>
        <p className="text-white/60">Gestión de cajeras.</p>
      </div>
      <div className="flex flex-col md:flex-row gap-2 md:items-center">
        <div className="flex-1">
          <FormInput placeholder="Buscar..." className="w-full" />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <FormSelect defaultValue="" className="min-w-40">
            <option value="" className="bg-[#0c0c0c]">Estado</option>
            <option value="active" className="bg-[#0c0c0c]">Activa</option>
            <option value="suspended" className="bg-[#0c0c0c]">Suspendida</option>
          </FormSelect>
          <FormSelect defaultValue="" className="min-w-40">
            <option value="" className="bg-[#0c0c0c]">Agencia</option>
            <option value="centro" className="bg-[#0c0c0c]">Agencia Centro</option>
            <option value="norte" className="bg-[#0c0c0c]">Agencia Norte</option>
          </FormSelect>
        </div>
      </div>
      <TableBase columns={columns} data={mockData} />
    </div>
  );
}


