import { PanelLayout } from "@/shared/components/layout";
import React from "react";

export default function _PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PanelLayout>{children}</PanelLayout>;
}
