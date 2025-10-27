"use client";

import React from "react";
import { Button } from "@/shared/components/ui";

type TWithdrawButtonProps = {
  onClick?: () => void;
};

export default function WithdrawButton({ onClick }: TWithdrawButtonProps) {
  return (
    <Button
      type="button"
      onClick={onClick}
      variant="secondary"
      size="xl"
      className="flex items-center gap-2"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M20 12H4"
        />
      </svg>
      Retirar
    </Button>
  );
}

