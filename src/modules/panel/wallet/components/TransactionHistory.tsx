"use client";

import React from "react";
import type { TTransaction } from "../wallet.types";
import TransactionStatusBadge from "./TransactionStatusBadge";
import { cn } from "@/shared/utils/tailwind.utils";

type TTransactionHistoryProps = {
  transactions: TTransaction[];
};

const Th = ({ children }: { children: React.ReactNode }) => {
  return (
    <th className="text-left py-4 px-4 text-white/60 font-semibold">
      {children}
    </th>
  );
};

const Td = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <td className={cn("py-4 px-4", className)}>{children}</td>;
};

export default function TransactionHistory({
  transactions,
}: TTransactionHistoryProps) {
  return (
    <div className="glass-strong rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6">
        Historial de Transacciones
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <Th>Tipo</Th>
              <Th>Monto</Th>
              <Th>Moneda</Th>
              <Th>Fecha</Th>
              <Th>Hora</Th>
              <Th>Estado</Th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <Td className="py-4 px-4 text-white font-medium">
                  {transaction.type}
                </Td>
                <Td
                  className={cn(
                    "font-bold",
                    transaction.amount.startsWith("+")
                      ? "text-green-400"
                      : "text-red-400"
                  )}
                >
                  {transaction.amount}
                </Td>
                <Td className="text-white/80">{transaction.currency}</Td>
                <Td className="text-white/80">{transaction.date}</Td>
                <Td className="text-white/80">{transaction.time}</Td>
                <Td>
                  <TransactionStatusBadge status={transaction.status} />
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
