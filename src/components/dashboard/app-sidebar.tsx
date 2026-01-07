"use client"

import { useState } from "react"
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
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { cn } from "@/lib/utils"
import { User, Notification } from "@/backend/interfaces/types"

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

  const handleSignOut = async () => {
    const backendType = process.env.NEXT_PUBLIC_BACKEND_TYPE || "serverless-dummy"
    if (backendType === "serverless") {
      await supabase.auth.signOut()
    } else {
      const { signOutAction } = await import("@/app/actions")
      await signOutAction()
    }
    router.push("/")
    router.refresh()
  }

  const unreadCount = (notifications || []).filter((n) => !n.is_read).length
  const isAdmin = user?.role === "superadmin"

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/organizations", label: "Organisasi", icon: Users },
    { href: "/events", label: "Acara", icon: Calendar },
    { href: "/announcements", label: "Pengumuman", icon: Megaphone },
    { href: "/news", label: "Berita", icon: Newspaper },
  ]

  // const [isHovered, setIsHovered] = useState(false)

  // Effective expanded state: Locked (isExpanded) OR Hovered
  // const isSidebarVisible = isExpanded || isHovered

  // REVERT TO PURE EXPANDED STATE because we are using Click-to-Toggle + Persistence
  const isSidebarVisible = isExpanded

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-background border-r border-border transition-all duration-300 flex flex-col",
        isSidebarVisible ? "w-64" : "w-20",
        className
      )}
    >
      {/* Header */}
      <div className="h-16 border-b border-border flex items-center justify-between px-4">
        <Link href="/dashboard" className={cn("flex items-center gap-2", !isSidebarVisible && "justify-center w-full")}>
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-primary-foreground font-bold text-lg">S</span>
          </div>
          {isSidebarVisible && <span className="font-bold text-xl">SIMAORKA</span>}
        </Link>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        <div className="space-y-1">
          {navItems.map((item) => {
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

        {/* Admin Section */}
        {isAdmin && (
          <div className="mt-6 pt-6 border-t border-border">
            <Link
              href="/admin"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                pathname.startsWith("/admin")
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent",
                !isSidebarVisible && "justify-center",
              )}
              title={!isSidebarVisible ? "Admin" : undefined}
            >
              <Shield className="h-5 w-5 flex-shrink-0" />
              {isSidebarVisible && <span>Admin</span>}
            </Link>
          </div>
        )}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-border p-2 space-y-1">
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={cn("w-full justify-start relative", !isSidebarVisible && "justify-center px-0")}
            >
              <Bell className="h-5 w-5 flex-shrink-0" />
              {isSidebarVisible && <span className="ml-3">Notifikasi</span>}
              {unreadCount > 0 && (
                <Badge className={cn("h-5 min-w-5 px-1 text-xs", isSidebarVisible ? "ml-auto" : "absolute -top-1 -right-1")}>
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="right" className="w-80">
            <DropdownMenuLabel>Notifikasi</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {(notifications || []).slice(0, 3).map((notif) => (
              <DropdownMenuItem key={notif.id} asChild>
                <Link href={notif.link || "/notifications"} className="flex flex-col items-start gap-1 py-3">
                  <span className="font-medium">{notif.title}</span>
                  <span className="text-xs text-muted-foreground">{notif.message}</span>
                </Link>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/notifications" className="w-full text-center text-primary">
                Lihat Semua Notifikasi
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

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
