import { TableBase, type ColumnProps, FormInput, FormSelect } from "@/shared/components/ui";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "agent" | "cashier" | "user";
};

const mockData: AdminUser[] = [
  { id: "u1", name: "Administrador", email: "admin@bp.com", role: "admin" },
  { id: "u2", name: "Juan Pérez", email: "juan@bp.com", role: "user" },
];

const columns: ColumnProps<AdminUser>[] = [
  { title: "Nombre", key: "name" },
  { title: "Correo", key: "email" },
  {
    title: "Rol",
    key: "role",
    render: (row) => (
      <span className="text-white/80 capitalize">{row.role}</span>
    ),
  },
];

export default function UsersView() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Usuarios</h1>
        <p className="text-white/60">Gestión de usuarios.</p>
      </div>
      <div className="flex flex-col md:flex-row gap-2 md:items-center">
        <div className="flex-1">
          <FormInput placeholder="Buscar..." className="w-full" />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <FormSelect defaultValue="" className="min-w-40">
            <option value="" className="bg-[#0c0c0c]">Rol</option>
            <option value="admin" className="bg-[#0c0c0c]">Admin</option>
            <option value="user" className="bg-[#0c0c0c]">Usuario</option>
            <option value="cashier" className="bg-[#0c0c0c]">Cajera</option>
            <option value="agent" className="bg-[#0c0c0c]">Agente</option>
          </FormSelect>
          <FormSelect defaultValue="" className="min-w-40">
            <option value="" className="bg-[#0c0c0c]">Estado</option>
            <option value="active" className="bg-[#0c0c0c]">Activo</option>
            <option value="inactive" className="bg-[#0c0c0c]">Inactivo</option>
          </FormSelect>
        </div>
      </div>
      <TableBase columns={columns} data={mockData} />
    </div>
  );
}


