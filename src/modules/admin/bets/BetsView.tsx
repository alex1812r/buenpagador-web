import { TableBase, type ColumnProps, FormInput, FormSelect } from "@/shared/components/ui";

type AdminBet = {
  id: string;
  user: string;
  game: string;
  amount: number;
  status: "pending" | "won" | "lost";
};

const mockData: AdminBet[] = [
  { id: "b1", user: "Juan Pérez", game: "Animalitos", amount: 10, status: "pending" },
  { id: "b2", user: "Ana Díaz", game: "Tripleta", amount: 20, status: "won" },
];

const columns: ColumnProps<AdminBet>[] = [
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
      <span
        className={
          row.status === "won"
            ? "text-green-400"
            : row.status === "lost"
            ? "text-red-400"
            : "text-white/70"
        }
      >
        {row.status}
      </span>
    ),
  },
];

export default function BetsView() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Apuestas</h1>
        <p className="text-white/60">Gestión de apuestas.</p>
      </div>
      <div className="flex flex-col md:flex-row gap-2 md:items-center">
        <div className="flex-1">
          <FormInput placeholder="Buscar..." className="w-full" />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <FormSelect defaultValue="" className="min-w-40">
            <option value="" className="bg-[#0c0c0c]">Estado</option>
            <option value="pending" className="bg-[#0c0c0c]">Pendiente</option>
            <option value="won" className="bg-[#0c0c0c]">Ganada</option>
            <option value="lost" className="bg-[#0c0c0c]">Perdida</option>
          </FormSelect>
          <FormSelect defaultValue="" className="min-w-40">
            <option value="" className="bg-[#0c0c0c]">Juego</option>
            <option value="animalitos" className="bg-[#0c0c0c]">Animalitos</option>
            <option value="tripleta" className="bg-[#0c0c0c]">Tripleta</option>
          </FormSelect>
        </div>
      </div>
      <TableBase columns={columns} data={mockData} />
    </div>
  );
}


