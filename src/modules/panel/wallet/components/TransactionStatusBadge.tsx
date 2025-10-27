"use client";

import React from "react";
import type { TTransaction } from "../wallet.types";

type TTransactionStatusBadgeProps = {
  status: TTransaction["status"];
};

export default function TransactionStatusBadge({
  status,
}: TTransactionStatusBadgeProps) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        status === "Completado"
          ? "bg-green-500/20 text-green-400"
          : "bg-yellow-500/20 text-yellow-400"
      }`}
    >
      {status}
    </span>
  );
}

