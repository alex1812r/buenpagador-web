import { TGameResult } from "../results.types";
import { TableBase, Badge } from "@/shared/components/ui";

export type TResultsTableProps = {
  results: TGameResult[];
};

export default function ResultsTable({ results }: TResultsTableProps) {
  return (
    <TableBase
      columns={[
        {
          title: "Juego",
          key: "gameName",
          render: (r) => (
            <div className="font-medium text-white">{r.gameName}</div>
          ),
        },
        {
          title: "Fecha",
          key: "date",
          render: (r) => (
            <div className="text-white/80">
              {new Date(r.date).toLocaleDateString("es-ES")}
            </div>
          ),
        },
        {
          title: "Número Ganador",
          key: "winningNumber",
          render: (r) => <Badge color="yellow">{r.winningNumber}</Badge>,
        },
        {
          title: "Ganador",
          key: "winner",
          render: (r) => <div className="text-white/80">{r.winner}</div>,
        },
        {
          title: "Premio",
          key: "prize",
          render: (r) => (
            <div className="font-bold text-green-400">{r.prize}</div>
          ),
        },
        {
          title: "Participantes",
          key: "participants",
          render: (r) => (
            <div className="text-white/60">{r.participants.toLocaleString()}</div>
          ),
        },
      ]}
      data={results}
    />
  );
}

