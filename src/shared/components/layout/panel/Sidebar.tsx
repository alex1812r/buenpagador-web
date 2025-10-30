"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth, useSidebar } from "@/shared/contexts";
import { Button } from "@/shared/components/ui";
import { ChevronLeft, ChevronRight, Shield, X } from "lucide-react";
import {
  HomeIcon,
  ResultsIcon,
  LoginIcon,
  PlayIcon,
  WalletIcon,
  HistoryIcon,
  ProfileIcon,
  LogoutIcon,
} from "@/shared/components/icons";
import { cn } from "@/shared/utils/tailwind.utils";
import { useIsMobile } from "@/shared/hooks";
import { useEffect } from "react";

const createRoute = (route: string) => `/panel/${route}`;

const guestMenuItems = [
  { id: "inicio", label: "Inicio", icon: HomeIcon, href: createRoute("") },
  {
    id: "resultados",
    label: "Resultados",
    icon: ResultsIcon,
    href: createRoute("results"),
  },
  { id: "login", label: "Login", icon: LoginIcon, href: "/auth/login" },
];

const loggedInMenuItems = [
  { id: "jugar", label: "Jugar", icon: PlayIcon, href: createRoute("") },
  { id: "billetera", label: "Puntos", icon: WalletIcon, href: createRoute("points") },
  {
    id: "historial",
    label: "Mi Historial",
    icon: HistoryIcon,
    href: createRoute("history"),
  },
  {
    id: "admin",
    label: "Admin",
    icon: Shield,
    href: "/admin",
  },
  { id: "perfil", label: "Mi Perfil", icon: ProfileIcon, href: createRoute("profile") },
];

export default function Sidebar() {
  const { isLoggedIn, signOut } = useAuth();
  const pathname = usePathname();
  const { isCollapsed, toggleCollapse, isOpen, closeSidebar } = useSidebar();
  const isMobile = useIsMobile();

  const menuItems = isLoggedIn ? loggedInMenuItems : guestMenuItems;

  // Close sidebar on mobile when route changes
  useEffect(() => {
    if (isMobile && isOpen) {
      closeSidebar();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, isMobile]); // Remove closeSidebar and isOpen from dependencies to avoid loops

  // On mobile: handle button as close
  // On desktop: handle button as collapse
  const handleToggle = () => {
    if (isMobile) {
      closeSidebar();
    } else {
      toggleCollapse();
    }
  };

  // Handler to close sidebar on mobile when clicking a link
  const handleLinkClick = () => {
    if (isMobile) {
      closeSidebar();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={closeSidebar}
          aria-label="Close menu"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen flex flex-col z-50 transition-all duration-300",
          // Desktop: collapsible behavior
          !isMobile && (isCollapsed ? "w-[80px]" : "w-[280px]"),
          // Mobile: hide/show behavior with slide animation
          isMobile && "w-[280px]",
          isMobile && (isOpen ? "translate-x-0" : "-translate-x-full")
        )}
      >
      <div className={
        cn(
          "glass-strong h-full",
          isMobile ? "py-6 px-6" : isCollapsed ? "py-6 px-2" : "py-6 px-6"
        )
      }>
        <Button
          onClick={handleToggle}
          variant="primary"
          size="sm"
          elevate={false}
          className={cn(
            "absolute -right-3 top-8 w-6 h-6 rounded-full shadow-lg z-10 pointer-events-auto",
            // On mobile, hide button when sidebar is closed
            isMobile && !isOpen && "-translate-x-full opacity-0"
          )}
          aria-label={
            isMobile 
              ? "Close menu" 
              : isCollapsed 
              ? "Expand menu" 
              : "Collapse menu"
          }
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

        <Link href="/" onClick={handleLinkClick} className="block mb-12">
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
          {menuItems.map((item) => {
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
                {showLabel && (
                  <span className="font-medium">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {isLoggedIn && (
          <>
            {(isMobile || !isCollapsed) && (
              <div className="glass rounded-xl p-4 my-4">
                <div className="text-sm text-white/60 mb-1">Balance Total</div>
                <div className="text-2xl font-bold text-yellow-400">
                  $1,250.00
                </div>
                <Link
                  href={createRoute("wallet")}
                  onClick={handleLinkClick}
                  className="w-full mt-3 btn-yellow rounded-lg py-2 text-sm block text-center"
                >
                  Recargar
                </Link>
              </div>
            )}
            <Button
              onClick={signOut}
              variant="nav"
              size="md"
              fullWidth
              elevate={false}
              className={cn(
                "px-4 py-3 rounded-xl flex items-center justify-start gap-3",
              )}
            >
              <LogoutIcon className="w-5 h-5" />
              {(isMobile || !isCollapsed) && (
                <span className="font-medium">Cerrar Sesión</span>
              )}
            </Button>
          </>
        )}
      </div>
    </aside>
    </>
  );
}
