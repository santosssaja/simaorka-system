"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/shared/ui/button"
import {
  Bell,
  Shield,
  LogOut,
  User as UserIcon,
  LayoutDashboard,
  Users,
  Calendar,
  Megaphone,
  Newspaper,
  Settings,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  MessageCircle,
  FileText,
  CreditCard,
  Building,
  Home
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/shared/ui/dropdown-menu"
// import { Backend } from "@/backend" // REMOVED
import { BACKEND_TYPE } from "@/lib/config"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { cn } from "@/lib/utils"
// import { User, Notification } from "@/backend/interfaces/types" // UPDATED
import { User, Notification } from "@/data/provider/types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/ui/select"
import { dataProvider } from "@/data/provider"

interface AppSidebarProps {
  isExpanded: boolean
  setIsExpanded: (expanded: boolean) => void
  user: User | null
  notifications: Notification[]
  className?: string
}

export function AppSidebar({ isExpanded, setIsExpanded, user, notifications, className }: AppSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()

  // Detect if we are in an Organization Context
  // Path format: /org/[slug]/...
  const orgSlugMatch = pathname.match(/^\/org\/([^\/]+)/)
  const currentOrgSlug = orgSlugMatch ? orgSlugMatch[1] : null

  const handleSignOut = async () => {
    const backendType = BACKEND_TYPE
    if (backendType === "serverless") {
      await supabase.auth.signOut()
    } else {
      await dataProvider.auth.logout()
    }
    router.push("/")
    router.refresh()
  }

  const unreadCount = (notifications || []).filter((n) => !n.is_read).length
  const isAdmin = user?.role === "superadmin" // System Admin
  // For Org Admin, we'd check against member role in the specific org, but simplified for now.

  // Global Navigation (Dashboard)
  const globalNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/organizations", label: "Cari Organisasi", icon: Users }, // Redirects to explorer
    { href: "/events", label: "Kalender Global", icon: Calendar },
  ]

  // Org-Specific Navigation
  const orgNavItems = currentOrgSlug ? [
    { href: `/org/${currentOrgSlug}/dashboard`, label: "Dashboard", icon: LayoutDashboard },
    { href: `/org/${currentOrgSlug}/announcements`, label: "Pengumuman", icon: Megaphone },
    { href: `/org/${currentOrgSlug}/events`, label: "Acara & Kalender", icon: Calendar },
    { href: `/org/${currentOrgSlug}/discussions`, label: "Diskusi", icon: MessageSquare },
    { href: `/org/${currentOrgSlug}/chat`, label: "Chat", icon: MessageCircle },
    { href: `/org/${currentOrgSlug}/documents`, label: "Dokumen", icon: FileText },
    { href: `/org/${currentOrgSlug}/members`, label: "Anggota", icon: Users },
    // Admin only ideally:
    { href: `/org/${currentOrgSlug}/finance`, label: "Keuangan", icon: CreditCard },
  ] : []

  const isSidebarVisible = isExpanded

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-background border-r border-border transition-all duration-300 flex flex-col",
        isSidebarVisible ? "w-64" : "w-20",
        className
      )}
    >
      {/* Header / Org Switcher */}
      <div className="h-16 border-b border-border flex items-center px-4 gap-2">
        {isSidebarVisible ? (
          currentOrgSlug ? (
            <div className="w-full">
              {/* Mock Org Switcher */}
              <Select defaultValue={currentOrgSlug} onValueChange={(val) => router.push(val === 'dashboard' ? '/dashboard' : `/org/${val}/dashboard`)}>
                <SelectTrigger className="w-full h-10 border-none shadow-none font-bold text-lg px-0 hover:bg-transparent focus:ring-0">
                  <SelectValue placeholder="Pilih Org" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dashboard">
                    <span className="flex items-center gap-2"><Home className="w-4 h-4" /> Global Dashboard</span>
                  </SelectItem>
                  {/* Mock List */}
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel className="text-xs">Organisasi Saya</DropdownMenuLabel>
                  <SelectItem value={currentOrgSlug}>{currentOrgSlug.toUpperCase()}</SelectItem>
                  <SelectItem value="bem-univ">BEM UNIV</SelectItem>
                </SelectContent>
              </Select>
              <div className="text-xs text-muted-foreground px-1 -mt-1">
                {isAdmin ? "Admin" : "Anggota"}
              </div>
            </div>
          ) : (
            <Link href="/dashboard" className="flex items-center gap-2 w-full">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <span className="font-bold text-xl">SIMAORKA</span>
            </Link>
          )
        ) : (
          <div className="w-full flex justify-center">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-primary-foreground font-bold text-lg">{currentOrgSlug ? currentOrgSlug.charAt(0).toUpperCase() : "S"}</span>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        <div className="space-y-1">
          {currentOrgSlug && isSidebarVisible && (
            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground">Menu Organisasi</div>
          )}
          {(currentOrgSlug ? orgNavItems : globalNavItems).map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent",
                  !isSidebarVisible && "justify-center",
                )}
                title={!isSidebarVisible ? item.label : undefined}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {isSidebarVisible && <span>{item.label}</span>}
              </Link>
            )
          })}
        </div>

        {/* Global Menu Link when in Org Mode */}
        {currentOrgSlug && (
          <div className="mt-4 pt-4 border-t border-border space-y-1">
            {isSidebarVisible && <div className="px-3 py-2 text-xs font-semibold text-muted-foreground">Global</div>}
            <Link
              href="/dashboard"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent",
                !isSidebarVisible && "justify-center",
              )}
            >
              <Home className="h-5 w-5 flex-shrink-0" />
              {isSidebarVisible && <span>Ke Dashboard Utama</span>}
            </Link>
          </div>
        )}

        {/* Admin Section (System Admin) */}
        {isAdmin && (
          <div className="mt-6 pt-6 border-t border-border">
            {isSidebarVisible && <div className="px-3 py-2 text-xs font-semibold text-muted-foreground">Campus Admin</div>}
            <Link
              href="/admin"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                pathname.startsWith("/admin")
                  ? "bg-destructive text-destructive-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent",
                !isSidebarVisible && "justify-center",
              )}
              title={!isSidebarVisible ? "Admin" : undefined}
            >
              <Shield className="h-5 w-5 flex-shrink-0" />
              {isSidebarVisible && <span>System Admin</span>}
            </Link>
          </div>
        )}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-border p-2 space-y-1">
        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className={cn("w-full justify-start", !isSidebarVisible && "justify-center px-0")}>
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarImage src={user?.avatar_url || "/placeholder.svg"} />
                <AvatarFallback>{user?.full_name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
              {isSidebarVisible && (
                <div className="ml-3 flex flex-col items-start text-left overflow-hidden">
                  <span className="text-sm font-medium truncate w-full">{user?.full_name || "User"}</span>
                  <span className="text-xs text-muted-foreground truncate w-full">{user?.email}</span>
                </div>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="right">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span>{user?.full_name || "User"}</span>
                <span className="text-xs text-muted-foreground font-normal">{user?.email}</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard">
                <UserIcon className="mr-2 h-4 w-4" />
                Profil
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/notifications/settings">
                <Settings className="mr-2 h-4 w-4" />
                Pengaturan
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Keluar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-3 top-20 h-6 w-6 rounded-full border border-border bg-background shadow-md hover:bg-accent"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
      </Button>
    </aside>
  )
}
