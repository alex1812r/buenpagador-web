"use client";

import { useState } from "react";

// Mock data for animalitos results - in production this would come from an API
const mockResults = [
  {
    id: 1,
    date: "2025-01-15",
    time: "01:00 PM",
    draw: "Animalitos 1:00 PM",
    animal: "Tigre",
    number: "07",
    emoji: "🐯",
  },
  {
    id: 2,
    date: "2025-01-15",
    time: "12:00 PM",
    draw: "Animalitos 12:00 PM",
    animal: "León",
    number: "13",
    emoji: "🦁",
  },
  {
    id: 3,
    date: "2025-01-15",
    time: "11:00 AM",
    draw: "Animalitos 11:00 AM",
    animal: "Águila",
    number: "25",
    emoji: "🦅",
  },
  {
    id: 4,
    date: "2025-01-15",
    time: "10:00 AM",
    draw: "Animalitos 10:00 AM",
    animal: "Elefante",
    number: "18",
    emoji: "🐘",
  },
  {
    id: 5,
    date: "2025-01-15",
    time: "09:00 AM",
    draw: "Animalitos 9:00 AM",
    animal: "Caballo",
    number: "11",
    emoji: "🐴",
  },
  {
    id: 6,
    date: "2025-01-14",
    time: "07:00 PM",
    draw: "Animalitos 7:00 PM",
    animal: "Perro",
    number: "05",
    emoji: "🐕",
  },
];

export default function AnimalitosResults() {
  const [results] = useState(mockResults);

  return (
    <div aria-labelledby="animalitos-results-heading">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2">
        <h2
          id="animalitos-results-heading"
          className="text-2xl sm:text-3xl font-bold text-white"
        >
          Resultados de Animalitos
        </h2>
        <time className="text-white/60 text-sm sm:text-right">
          Actualizado hoy
        </time>
      </div>

      <p className="text-white/80 mb-6">
        Consulta los resultados más recientes de los sorteos de Animalitos en
        Venezuela. Resultados oficiales actualizados en tiempo real.
      </p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((result) => (
            <article
              key={result.id}
              className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white font-semibold text-lg">
                    {result.draw}
                  </h3>
                  <time
                    dateTime={`${result.date}T${result.time}`}
                    className="text-white/60 text-sm"
                  >
                    {result.date} - {result.time}
                  </time>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-xl border border-yellow-400/30">
                <div className="text-5xl">{result.emoji}</div>
                <div>
                  <div className="text-yellow-400 font-bold text-2xl">
                    {result.number}
                  </div>
                  <div className="text-white font-semibold text-lg">
                    {result.animal}
                  </div>
                </div>
              </div>
            </article>
          ))}
      </div>

      {/* SEO-friendly structured data */}
      <div className="mt-6 text-white/60 text-sm">
        <p>
          <strong>Resultados Animalitos Venezuela:</strong> Encuentra aquí los
          resultados oficiales de los sorteos de Animalitos. Consulta los
          números ganadores, animales premiados y horarios de cada sorteo del
          día de hoy y días anteriores.
        </p>
      </div>
    </div>
  );
}
