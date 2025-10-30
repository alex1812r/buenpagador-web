"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/shared/components/ui";
import { ChevronLeft, ChevronRight, X, Building2, BadgeDollarSign, Users, Ticket } from "lucide-react";
import { cn } from "@/shared/utils/tailwind.utils";
import { useIsMobile } from "@/shared/hooks";
import { useSidebar } from "@/shared/contexts";

const createRoute = (route: string) => `/admin/${route}`;

const adminMenuItems = [
  { id: "agencias", label: "Agencias", href: createRoute("agencies"), icon: Building2 },
  { id: "cajeras", label: "Cajeras", href: createRoute("cashiers"), icon: BadgeDollarSign },
  { id: "usuarios", label: "Usuarios", href: createRoute("users"), icon: Users },
  { id: "apuestas", label: "Apuestas", href: createRoute("bets"), icon: Ticket },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, toggleCollapse, isOpen, closeSidebar } = useSidebar();
  const isMobile = useIsMobile();

  const handleToggle = () => {
    if (isMobile) {
      closeSidebar();
    } else {
      toggleCollapse();
    }
  };

  const handleLinkClick = () => {
    if (isMobile) closeSidebar();
  };

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen flex flex-col z-50 transition-all duration-300",
        !isMobile && (isCollapsed ? "w-[80px]" : "w-[280px]"),
        isMobile && "w-[280px]",
        isMobile && (isOpen ? "translate-x-0" : "-translate-x-full")
      )}
    >
      <div
        className={cn(
          "glass-strong h-full",
          isMobile ? "py-6 px-6" : isCollapsed ? "py-6 px-2" : "py-6 px-6"
        )}
      >
        <Button
          onClick={handleToggle}
          variant="primary"
          size="sm"
          elevate={false}
          className={cn(
            "absolute -right-3 top-8 w-6 h-6 rounded-full shadow-lg z-10 pointer-events-auto",
            isMobile && !isOpen && "-translate-x-full opacity-0"
          )}
          aria-label={isMobile ? "Close menu" : isCollapsed ? "Expand menu" : "Collapse menu"}
        >
          <div className="fixed">
            {isMobile ? (
              <X className="w-4 h-4" />
            ) : isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </div>
        </Button>

        {/* Logo */}
        <Link href="/" onClick={handleLinkClick} className="block mb-12 mt-2">
          <div
            className={cn(
              "flex items-center",
              isMobile ? "gap-3" : isCollapsed ? "justify-center" : "gap-3"
            )}
          >
            <Image
              src="/images/buen-pagador-logo.png"
              alt="Buen Pagador"
              width={48}
              height={48}
              style={{ minWidth: 48, minHeight: 48 }}
              className="rounded-full"
            />
            {(isMobile || !isCollapsed) && (
              <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                BUEN PAGADOR
              </h1>
            )}
          </div>
        </Link>

        <nav className="flex-1 space-y-2">
          {adminMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            const showLabel = isMobile || !isCollapsed;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={handleLinkClick}
                className={cn(
                  "w-full flex items-center py-3 rounded-xl transition-all",
                  isMobile ? "gap-3 px-4" : isCollapsed ? "justify-center px-2" : "gap-3 px-4",
                  isActive
                    ? "bg-white/10 text-white shadow-lg"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
                title={!showLabel ? item.label : undefined}
              >
                <Icon className="min-w-5 min-h-5" />
                {showLabel && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}


