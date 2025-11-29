"use client"

import type React from "react"

import { AppSidebar } from "./app-sidebar"
import { useState } from "react"

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
      <main className={`transition-all duration-300 ${isExpanded ? "ml-64" : "ml-20"}`}>
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  )
}
