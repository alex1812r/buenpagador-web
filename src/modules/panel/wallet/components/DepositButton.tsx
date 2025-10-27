"use client";

import React from "react";
import { Button } from "@/shared/components/ui";

type TDepositButtonProps = {
  onClick?: () => void;
};

export default function DepositButton({ onClick }: TDepositButtonProps) {
  return (
    <Button
      type="button"
      onClick={onClick}
      variant="primary"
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
          d="M12 4v16m8-8H4"
        />
      </svg>
      Depositar
    </Button>
  );
}

