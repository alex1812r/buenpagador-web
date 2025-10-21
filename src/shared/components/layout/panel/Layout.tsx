"use client";

import { useSidebar } from "@/shared/contexts";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { useIsMobile } from "@/shared/hooks";
import Footer from "./Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { isCollapsed } = useSidebar();
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen flex flex-col">
      {isMobile && <TopBar />}
      <Sidebar />
      <div
        className={`flex-1 transition-all duration-300 ${
          isMobile
            ? "ml-0 pt-20" // En mobile: sin margen izquierdo, con padding top para el TopBar
            : isCollapsed
            ? "ml-[80px]"
            : "ml-[280px]"
        }`}
      >
        <div className="p-4 sm:p-6 md:p-8">{children}</div>
        <Footer />
      </div>
    </div>
  );
}
