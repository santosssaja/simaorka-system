"use client"

import { AppSidebar } from "./app-sidebar"
import { useState } from "react"
import { User, Notification } from "@/backend/interfaces/types"
import { Sheet, SheetContent, SheetTrigger } from "@/components/shared/ui/sheet"
import { Button } from "@/components/shared/ui/button"
import { Menu } from "lucide-react"
import { DynamicBreadcrumb } from "../shared/dynamic-breadcrumb"

export function AppLayout({
  children,
  user,
  notifications,
  defaultOpen = true,
}: {
  children: React.ReactNode
  user: User | null
  notifications: Notification[]
  defaultOpen?: boolean
}) {
  const [isExpanded, setIsExpanded] = useState(defaultOpen)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const handleSetExpanded = (expanded: boolean) => {
    setIsExpanded(expanded)
    document.cookie = `sidebar:state=${expanded}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
  }

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center p-4 border-b bg-background sticky top-0 z-50">
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 border-r-0 w-72">
            <AppSidebar
              isExpanded={true}
              setIsExpanded={() => { }}
              user={user}
              notifications={notifications}
              className="w-full relative h-full border-r-0"
            />
          </SheetContent>
        </Sheet>
        <span className="ml-4 font-bold text-lg">SIMAORKA</span>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block z-40 relative">
        <AppSidebar
          isExpanded={isExpanded}
          setIsExpanded={handleSetExpanded}
          user={user}
          notifications={notifications}
        />
      </div>

      {/* Main Content */}

      {/* ... */}

      <main
        className={`flex-1 transition-all duration-300 w-full ${isExpanded ? "lg:ml-64" : "lg:ml-20"
          }`}
      >
        <div className="p-4 lg:p-8">
          <DynamicBreadcrumb />
          {children}
        </div>
      </main>
    </div>
  )
}
