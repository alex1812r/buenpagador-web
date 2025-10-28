import React, { useEffect, useMemo, useState } from "react";
import { TAnimal } from "./betting.types";

const games = [
  {
    id: "granjita",
    name: "La Granjita",
    times: ["2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
  },
  {
    id: "lotto-activo",
    name: "Loto Activo",
    times: ["2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
  },
];

export type TBettingFormProps = {
  selectedAnimals: TAnimal[];
};
export type TAnimalBet = TAnimal & {
  amount: number;
};
export default function BettingForm({ selectedAnimals }: TBettingFormProps) {
  const [animalBets, setAnimalBets] = useState<TAnimalBet[]>([]);
  const [selectedGame, setSelectedGame] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [currency, setCurrency] = useState<"usd" | "ves">("ves");
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const animalBetsMap = useMemo(() => {
    return (
      animalBets.reduce((acc: Record<string, TAnimalBet>, bet: TAnimalBet) => {
        acc[bet.number] = bet;
        return acc;
      }, {} as Record<string, TAnimalBet>) || {}
    );
  }, [animalBets]);

  useEffect(() => {
    setAnimalBets(
      selectedAnimals.map((animal) => ({
        ...animal,
        amount: animalBetsMap[animal.number]?.amount || 0,
      }))
    );
  }, [selectedAnimals]);

  const walletBalance = { usd: 0, ves: 0 };

  const selectedGameData = games.find((g) => g.id === selectedGame);

  const calculateTotal = () => {
    return animalBets
      .reduce((sum, bet) => sum + (bet.amount || 0), 0)
      .toFixed(2);
  };

  const updateBetAmount = (index: number, amount: number) => {
    setAnimalBets((prev) =>
      prev.map((animal, i) =>
        i === index ? { ...animal, amount } : animal
      )
    );
  };

  const handleSubmit = () => {
    console.log("submit");
  };

  return (
    <div className="glass-strong rounded-lg p-3 h-fit sticky top-0 max-h-[calc(100vh-100px)] overflow-y-auto">
      <h3 className="text-lg font-bold text-white mb-3 text-center">Ticket</h3>

      <div className="mb-3">
        <label className="block text-xs font-semibold text-white mb-1">
          Moneda
        </label>
        <div className="flex gap-1">
          <button
            onClick={() => setCurrency("ves")}
            className={`flex-1 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              currency === "ves"
                ? "bg-yellow-400 text-black"
                : "glass text-white hover:bg-white/10"
            }`}
          >
            VES
          </button>
          <button
            onClick={() => setCurrency("usd")}
            className={`flex-1 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              currency === "usd"
                ? "bg-yellow-400 text-black"
                : "glass text-white hover:bg-white/10"
            }`}
          >
            USD
          </button>
        </div>
        <p className="text-xs text-white/60 mt-1">
          Saldo: {currency.toUpperCase()}{" "}
          {(currency === "usd" ? walletBalance.usd : walletBalance.ves).toFixed(
            2
          )}
        </p>
      </div>

      {animalBets.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-white/60 mb-1">Animalitos y montos:</p>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {animalBets.map((animal, i) => {
              return (
                <div
                  key={animal.number}
                  className="glass rounded-lg p-2 flex items-center gap-2"
                >
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-lg">{animal.emoji}</span>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {animal.name}
                      </p>
                      <p className="text-xs text-white/60">#{animal.number}</p>
                    </div>
                  </div>
                  <input
                    type="number"
                    value={animal.amount}
                    onChange={(e) => {
                      if (isNaN(+e.target.value)) return;
                      updateBetAmount(i, +e.target.value);
                    }}
                    placeholder="0.00"
                    className="w-20 bg-white/10 backdrop-blur-sm border border-white/20 rounded-md px-2 py-1 text-white text-xs placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-yellow-400"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Game selection */}
      <div className="mb-3">
        <label className="block text-xs font-semibold text-white mb-1">
          Juego
        </label>
        <select
          value={selectedGame}
          onChange={(e) => {
            setSelectedGame(e.target.value);
            setSelectedTime("");
          }}
          className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-400"
        >
          <option value="" className="bg-[#0c0c0c]">
            Seleccione...
          </option>
          {games.map((game) => (
            <option key={game.id} value={game.id} className="bg-[#0c0c0c]">
              {game.name}
            </option>
          ))}
        </select>
      </div>

      {/* Time selection */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-white mb-1">
          Hora del Sorteo
        </label>
        <select
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
          disabled={!selectedGame}
          className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-yellow-400 disabled:opacity-50"
        >
          <option value="" className="bg-[#0c0c0c]">
            Seleccione...
          </option>
          {selectedGameData?.times.map((time) => (
            <option key={time} value={time} className="bg-[#0c0c0c]">
              {time}
            </option>
          ))}
        </select>
      </div>

      {/* Total */}
      <div className="glass rounded-lg p-3 mb-4">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-white/60">Animalitos:</span>
          <span className="font-bold text-sm text-white">{animalBets.length}</span>
        </div>
        <div className="border-t border-white/20 pt-1 mt-1">
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold text-white">Total:</span>
            <span className="text-lg font-bold text-yellow-400">
              {currency.toUpperCase()} {calculateTotal()}
            </span>
          </div>
        </div>
      </div>

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        className="w-full btn-yellow rounded-lg py-2.5 text-sm font-bold"
      >
        → Realizar Apuesta
      </button>
    </div>
  );
}
