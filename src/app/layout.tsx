import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../shared/contexts";
import { SidebarProvider } from "../shared/contexts";
import { Suspense } from "react";
import { SuspenseLoader } from "@/shared/components/ui";

export const metadata: Metadata = {
  title: "Buen Pagador - La Lotería Más Confiable de Venezuela",
  description:
    "Buen Pagador: La lotería más confiable de Venezuela. Resultados en tiempo real, pronósticos precisos y la mejor experiencia de juego. ¡Tu suerte está aquí!",
  keywords: [
    "lotería venezuela",
    "buen pagador",
    "tripleta",
    "parley",
    "quiniela",
    "resultados lotería",
    "pronósticos",
    "sorteos venezuela",
  ],
  authors: [{ name: "Buen Pagador" }],
  metadataBase: new URL("https://buenpagador.ve"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Buen Pagador - La Lotería Más Confiable de Venezuela",
    description:
      "Resultados en tiempo real, pronósticos precisos y la mejor experiencia de juego. Más de 15 años de confianza.",
    type: "website",
    images: "https://lovable.dev/opengraph-image-p98pqg.png",
  },
  twitter: {
    card: "summary_large_image",
    site: "@buenpagador",
    images: "https://lovable.dev/opengraph-image-p98pqg.png",
  },
};
// 2. Configurar la fuente
const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 3. Aplicar la fuente al body */}
      <body className={roboto.className}>
        <AuthProvider>
          <SidebarProvider>
            <Suspense fallback={<SuspenseLoader />}>{children}</Suspense>
          </SidebarProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
