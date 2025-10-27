import { TTransaction } from "./wallet.types";

export default [
  {
    id: "1",
    type: "Depósito",
    amount: "+$500.00",
    currency: "USD",
    date: "2025-09-29",
    time: "14:30",
    status: "Completado",
  },
  {
    id: "2",
    type: "Apuesta",
    amount: "-Bs. 150.00",
    currency: "VES",
    date: "2025-09-29",
    time: "12:15",
    status: "Completado",
  },
  {
    id: "3",
    type: "Premio",
    amount: "+Bs. 450.00",
    currency: "VES",
    date: "2025-09-28",
    time: "18:45",
    status: "Completado",
  },
  {
    id: "4",
    type: "Retiro",
    amount: "-$200.00",
    currency: "USD",
    date: "2025-09-27",
    time: "10:20",
    status: "Procesando",
  },
  {
    id: "5",
    type: "Depósito",
    amount: "+Bs. 300.00",
    currency: "VES",
    date: "2025-09-26",
    time: "16:00",
    status: "Completado",
  },
] as TTransaction[];