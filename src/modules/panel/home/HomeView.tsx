"use client";

import React, { useState } from 'react'
import { HeroSection, AnimalitosResults, LotteriesScroll } from './components'

type TabType = 'lotteries' | 'animalitos';

export default function HomeView() {
  const [activeTab, setActiveTab] = useState<TabType>('animalitos');

  const tabs = [
    { id: 'animalitos' as TabType, label: 'Resultados Animalitos', component: <AnimalitosResults /> },
    { id: 'lotteries' as TabType, label: 'Todos los Sorteos', component: <LotteriesScroll /> },
  ];

  return (
    <>
      <HeroSection />
      
      {/* Tabs Section */}
      <section className="mt-8">
        <div className="glass rounded-2xl md:rounded-3xl p-4 md:p-5 lg:p-6">
          {/* Tab Navigation */}
          <div className="flex bg-white/5 rounded-xl p-1 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 lg:py-3 px-2 lg:px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-yellow-400 text-gray-900 shadow-lg'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            {tabs.find(tab => tab.id === activeTab)?.component}
          </div>
        </div>
      </section>
    </>
  )
}
