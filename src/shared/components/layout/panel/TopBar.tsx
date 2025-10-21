"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useSidebar } from "@/shared/contexts";
import { Button } from "@/shared/components/ui";

export default function TopBar() {
  const { openSidebar } = useSidebar();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16  border-b border-white/10">
      <div className="glass-strong h-full px-4 flex items-center justify-between">
        <Button
          onClick={openSidebar}
          variant="ghost"
          size="sm"
          className="w-10 h-10 rounded-lg"
          elevate={false}
          aria-label="Abrir menú"
        >
          <Menu className="w-6 h-6" />
        </Button>

        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/buen-pagador-logo.png"
            alt="Buen Pagador"
            width={32}
            height={32}
            className="rounded-full"
          />
          <h1 className="text-lg font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
            BUEN PAGADOR
          </h1>
        </Link>

        {/* Space for future actions (notifications, etc) */}
        <div className="w-10" />
      </div>
    </header>
  );
}

