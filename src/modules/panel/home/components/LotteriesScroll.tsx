"use client"

import { useRef, useState } from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "@/shared/components/icons"
// import { BettingDialog } from "@/components/betting-dialog"

const lotteries = [
  {
    name: "La Granjita",
    prize: "$5,000",
    gradient: "gradient-pink",
  },
  {
    name: "Triple Gordo",
    prize: "$3,500",
    gradient: "gradient-cyan",
  },
  {
    name: "Lotto Activo",
    prize: "$8,200",
    gradient: "gradient-orange",
  },
  {
    name: "Animalitos",
    prize: "$2,750",
    gradient: "gradient-purple",
  },
  {
    name: "Mega Millones",
    prize: "$15,000",
    gradient: "gradient-yellow",
  },
  {
    name: "Chance",
    prize: "$4,100",
    gradient: "gradient-green",
  },
  {
    name: "Triple Zulia",
    prize: "$6,800",
    gradient: "gradient-pink",
  },
]

export default function LotteriesScroll() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [bettingOpen, setBettingOpen] = useState(false)

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300
      const newScrollLeft =
        scrollContainerRef.current.scrollLeft + (direction === "right" ? scrollAmount : -scrollAmount)
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      })
    }
  }

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Todos los Sorteos</h2>
        <div className="flex gap-2">
          <button
            onClick={() => handleScroll("left")}
            className="glass rounded-full w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-all"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
          <button
            onClick={() => handleScroll("right")}
            className="glass rounded-full w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-all"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

        <div ref={scrollContainerRef} className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth">
          {lotteries.map((lottery, index) => (
            <div
              key={index}
              className={`flex-shrink-0 w-[280px] ${lottery.gradient} rounded-3xl p-6 relative overflow-hidden group hover:scale-105 transition-transform duration-300`}
            >
              <div className="glass rounded-2xl w-16 h-16 flex items-center justify-center mb-4">
                <span className="text-2xl">🎲</span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">{lottery.name}</h3>

              <div className="glass rounded-full px-4 py-2 inline-flex items-center gap-2 mb-6">
                <span className="text-sm text-white/80">Premio:</span>
                <span className="font-bold text-yellow-400 text-lg">{lottery.prize}</span>
              </div>

              <button
                onClick={() => setBettingOpen(true)}
                className="w-full btn-yellow rounded-2xl py-3 text-sm font-bold"
              >
                JUGAR AHORA
              </button>

              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
            </div>
          ))}
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* <BettingDialog open={bettingOpen} onOpenChange={setBettingOpen} /> */}
    </>
  )
}
