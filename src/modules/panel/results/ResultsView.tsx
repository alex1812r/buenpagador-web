"use client";

import { Trophy, Calendar, Users, TrendingUp } from "lucide-react";
import { StatCard, ResultsTable } from "./components";
import { TGameResult } from "./results.types";

// Mock data for game results
const gameResults: TGameResult[] = [
  {
    id: 1,
    gameName: "Lotería Nacional",
    date: "2024-01-15",
    winner: "Juan Pérez",
    prize: "$50,000",
    participants: 1250,
    winningNumber: "12345",
  },
  {
    id: 2,
    gameName: "Mega Sorteo",
    date: "2024-01-14",
    winner: "María González",
    prize: "$100,000",
    participants: 2340,
    winningNumber: "67890",
  },
  {
    id: 3,
    gameName: "Sorteo Diario",
    date: "2024-01-13",
    winner: "Carlos Rodríguez",
    prize: "$25,000",
    participants: 890,
    winningNumber: "54321",
  },
  {
    id: 4,
    gameName: "Lotería Nacional",
    date: "2024-01-12",
    winner: "Ana Martínez",
    prize: "$50,000",
    participants: 1180,
    winningNumber: "98765",
  },
  {
    id: 5,
    gameName: "Mega Sorteo",
    date: "2024-01-11",
    winner: "Luis Hernández",
    prize: "$100,000",
    participants: 2150,
    winningNumber: "11223",
  },
  {
    id: 6,
    gameName: "Sorteo Diario",
    date: "2024-01-10",
    winner: "Sofia López",
    prize: "$25,000",
    participants: 920,
    winningNumber: "44556",
  },
];

export default function ResultsView() {

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          Resultados de Juegos
        </h1>
        <p className="text-white/60">
          Consulta los resultados de todos los sorteos realizados
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Trophy}
          iconColor="text-yellow-400"
          iconBgColor="bg-yellow-400/20"
          label="Total Premios"
          value="$350,000"
        />
        <StatCard
          icon={Calendar}
          iconColor="text-blue-400"
          iconBgColor="bg-blue-400/20"
          label="Sorteos"
          value={6}
        />
        <StatCard
          icon={Users}
          iconColor="text-green-400"
          iconBgColor="bg-green-400/20"
          label="Participantes"
          value="8,730"
        />
        <StatCard
          icon={TrendingUp}
          iconColor="text-purple-400"
          iconBgColor="bg-purple-400/20"
          label="Ganadores"
          value={6}
        />
      </div>

      {/* Results Table */}
      <ResultsTable results={gameResults} />
    </div>
  );
}
