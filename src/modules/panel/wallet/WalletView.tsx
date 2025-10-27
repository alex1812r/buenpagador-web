"use client";

import React, { useState } from "react";
import {
  TransactionHistory,
  GoldBalanceCard,
  SilverBalanceCard,
  DepositButton,
  WithdrawButton,
} from "./components";
import data from "./mockup";

export default function WalletView() {
  const [goldBalance] = useState(1250.0);
  const [silverBalance] = useState(3450.5);

  return (
    <div>
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-white mb-8">Billetera</h1>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <GoldBalanceCard balance={goldBalance} />
        <SilverBalanceCard balance={silverBalance} />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mb-8">
        <DepositButton />
        <WithdrawButton />
      </div>

      {/* Transaction History */}
      <TransactionHistory transactions={data} />
    </div>
  );
}
