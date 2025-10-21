import { TGameResult } from "../results.types";

export type TResultsTableProps = {
  results: TGameResult[];
};

export default function ResultsTable({ results }: TResultsTableProps) {
  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left p-4 text-sm font-medium text-white/60">
                Juego
              </th>
              <th className="text-left p-4 text-sm font-medium text-white/60">
                Fecha
              </th>
              <th className="text-left p-4 text-sm font-medium text-white/60">
                Número Ganador
              </th>
              <th className="text-left p-4 text-sm font-medium text-white/60">
                Ganador
              </th>
              <th className="text-left p-4 text-sm font-medium text-white/60">
                Premio
              </th>
              <th className="text-left p-4 text-sm font-medium text-white/60">
                Participantes
              </th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr
                key={result.id}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="p-4">
                  <div className="font-medium text-white">
                    {result.gameName}
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-white/80">
                    {new Date(result.date).toLocaleDateString("es-ES")}
                  </div>
                </td>
                <td className="p-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-yellow-400/20 text-yellow-400 font-mono font-bold">
                    {result.winningNumber}
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-white/80">{result.winner}</div>
                </td>
                <td className="p-4">
                  <div className="font-bold text-green-400">
                    {result.prize}
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-white/60">
                    {result.participants.toLocaleString()}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

