"use client";

import React from "react";

type TBalanceCardProps = {
  balance: number;
  currency: string;
  currencySymbol: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  gradientFrom: string;
  gradientTo: string;
  iconColor: string;
};

export default function BalanceCard({
  balance,
  currency,
  currencySymbol,
  title,
  subtitle,
  icon,
  gradientFrom,
  gradientTo,
  iconColor,
}: TBalanceCardProps) {
  return (
    <div className="glass-strong rounded-2xl p-8 hover:scale-[1.02] transition-transform">
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`w-12 h-12 rounded-full bg-gradient-to-br from-${gradientFrom} to-${gradientTo} flex items-center justify-center`}
        >
          <div className={iconColor}>{icon}</div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white/80">{title}</h2>
          <p className="text-sm text-white/50">{subtitle}</p>
        </div>
      </div>
      <div className="text-5xl font-bold text-white mb-2">
        {currencySymbol} {balance.toFixed(2)}
      </div>
      <div className="text-sm text-white/60">
        Disponible para jugar y retirar
      </div>
    </div>
  );
}

