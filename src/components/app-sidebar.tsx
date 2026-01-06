"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Bell,
  Shield,
  LogOut,
  User,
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
import { useDummyData, dummyUser, dummyNotifications } from "@/lib/dummy-data"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface AppSidebarProps {
  isExpanded: boolean
  setIsExpanded: (expanded: boolean) => void
}

export function AppSidebar({ isExpanded, setIsExpanded }: AppSidebarProps) {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const router = useRouter()
  const pathname = usePathname()
  const isDummyMode = useDummyData()

  const supabase = createClient()

  useEffect(() => {
    if (isDummyMode) {
      setUser(dummyUser)
      setProfile(dummyUser)
    } else {
      supabase.auth.getUser().then(({ data: { user } }) => {
        setUser(user)

        if (user) {
          supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single()
            .then(({ data }) => {
              setProfile(data)
            })
        }
      })

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null)

        if (session?.user) {
          supabase
            .from("profiles")
            .select("*")
            .eq("id", session.user.id)
            .single()
            .then(({ data }) => {
              setProfile(data)
            })
        } else {
          setProfile(null)
        }
      })

      return () => subscription.unsubscribe()
    }
  }, [isDummyMode, supabase])

  const handleSignOut = async () => {
    if (!isDummyMode) {
      await supabase.auth.signOut()
    }
    router.push("/")
    router.refresh()
  }

  const unreadCount = isDummyMode ? dummyNotifications.filter((n) => !n.is_read).length : 3
  const isAdmin = profile?.role === "superadmin"

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/organizations", label: "Organisasi", icon: Users },
    { href: "/events", label: "Acara", icon: Calendar },
    { href: "/announcements", label: "Pengumuman", icon: Megaphone },
    { href: "/news", label: "Berita", icon: Newspaper },
  ]

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-background border-r border-border transition-all duration-300 flex flex-col",
        isExpanded ? "w-64" : "w-20",
      )}
    >
      {/* Header */}
      <div className="h-16 border-b border-border flex items-center justify-between px-4">
        <Link href="/dashboard" className={cn("flex items-center gap-2", !isExpanded && "justify-center w-full")}>
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-primary-foreground font-bold text-lg">S</span>
          </div>
          {isExpanded && <span className="font-bold text-xl">SIMAORKA</span>}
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
                  !isExpanded && "justify-center",
                )}
                title={!isExpanded ? item.label : undefined}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {isExpanded && <span>{item.label}</span>}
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
                !isExpanded && "justify-center",
              )}
              title={!isExpanded ? "Admin" : undefined}
            >
              <Shield className="h-5 w-5 flex-shrink-0" />
              {isExpanded && <span>Admin</span>}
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
              className={cn("w-full justify-start relative", !isExpanded && "justify-center px-0")}
            >
              <Bell className="h-5 w-5 flex-shrink-0" />
              {isExpanded && <span className="ml-3">Notifikasi</span>}
              {unreadCount > 0 && (
                <Badge className={cn("h-5 min-w-5 px-1 text-xs", isExpanded ? "ml-auto" : "absolute -top-1 -right-1")}>
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="right" className="w-80">
            <DropdownMenuLabel>Notifikasi</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {(isDummyMode ? dummyNotifications : []).slice(0, 3).map((notif) => (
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
            <Button variant="ghost" className={cn("w-full justify-start", !isExpanded && "justify-center px-0")}>
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarImage src={profile?.avatar_url || "/placeholder.svg"} />
                <AvatarFallback>{profile?.full_name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
              {isExpanded && (
                <div className="ml-3 flex flex-col items-start text-left overflow-hidden">
                  <span className="text-sm font-medium truncate w-full">{profile?.full_name || "User"}</span>
                  <span className="text-xs text-muted-foreground truncate w-full">{profile?.email || user?.email}</span>
                </div>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="right">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span>{profile?.full_name || "User"}</span>
                <span className="text-xs text-muted-foreground font-normal">{profile?.email || user?.email}</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard">
                <User className="mr-2 h-4 w-4" />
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
