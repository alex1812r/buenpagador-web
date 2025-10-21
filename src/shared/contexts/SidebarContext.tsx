"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface SidebarContextType {
  isCollapsed: boolean
  toggleCollapse: () => void
  isOpen: boolean
  toggleOpen: () => void
  openSidebar: () => void
  closeSidebar: () => void
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isOpen, setIsOpen] = useState(false) // Para mobile: hidden/visible

  useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed")
    const bool = saved ? JSON.parse(saved) === 'true' : false
    setIsCollapsed(bool)
  }, [])

  const toggleCollapse = () => {
    const newState = !isCollapsed
    setIsCollapsed(newState)
    localStorage.setItem("sidebar-collapsed", JSON.stringify(newState))
  }

  const toggleOpen = () => {
    setIsOpen(!isOpen)
  }

  const openSidebar = () => {
    setIsOpen(true)
  }

  const closeSidebar = () => {
    setIsOpen(false)
  }

  return (
    <SidebarContext.Provider 
      value={{ 
        isCollapsed, 
        toggleCollapse, 
        isOpen, 
        toggleOpen,
        openSidebar,
        closeSidebar 
      }}
    >
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (context === undefined) {
    throw new Error("useSidebar must be used within a SidebarProvider")
  }
  return context
}
