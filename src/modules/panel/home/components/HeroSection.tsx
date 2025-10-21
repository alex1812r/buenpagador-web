"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui";
// import { BettingDialog } from "@/components/betting-dialog"

export default function HeroSection() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [bettingOpen, setBettingOpen] = useState(false);

  return (
    <>
      <section className="mb-6">
        <div className="glass-strong rounded-2xl md:rounded-3xl p-4 md:p-5 lg:p-6 relative overflow-hidden">
          <div className="relative z-10">
            {/* Main content */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="flex-1 flex flex-col justify-center">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-balance leading-tight">
                  Gana Millones con {" "}
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                    Buen Pagador
                  </span>
                </h1>

                <p className="text-sm md:text-base text-white/80 mb-3 max-w-2xl">
                  Juega en los sorteos más grandes de Venezuela y gana premios
                  increíbles
                </p>

                {/* Actions - Only on mobile/tablet */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 lg:hidden">
                  <Button
                    onClick={() => setBettingOpen(true)}
                    variant="primary"
                    size="md"
                    className="rounded-full px-5 md:px-6 py-2.5 w-full sm:w-auto"
                  >
                    JUGAR AHORA
                  </Button>
                </div>
              </div>

              {/* Right column - Only on desktop */}
              <div className="hidden lg:flex flex-col items-center justify-center gap-4 w-48 flex-shrink-0 h-full">
                {/* Decorative visual element */}
                <div className="w-full h-32 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-3xl blur-2xl"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl opacity-50">
                    🎰
                  </div>
                </div>

                {/* Buttons in column */}
                <div className="flex flex-col gap-3 w-full">
                  <Button
                    onClick={() => setBettingOpen(true)}
                    variant="primary"
                    size="lg"
                    fullWidth
                    className="rounded-full"
                  >
                    JUGAR AHORA
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Background effects */}
          <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* <BettingDialog open={bettingOpen} onOpenChange={setBettingOpen} /> */}
    </>
  );
}
