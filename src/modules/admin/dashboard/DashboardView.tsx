export default function AdminDashboardView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-white/60">Resumen general del panel administrativo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass rounded-xl p-4">
          <div className="text-white/60 text-sm">Usuarios</div>
          <div className="text-white text-2xl font-bold">100</div>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="text-white/60 text-sm">Juegos activos</div>
          <div className="text-white text-2xl font-bold">100</div>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="text-white/60 text-sm">Transacciones hoy</div>
          <div className="text-white text-2xl font-bold">100</div>
        </div>
      </div>
    </div>
  );
}


