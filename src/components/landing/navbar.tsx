"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/shared/ui/button"
import { Menu, X, Bell, Shield, LogOut, User as UserIcon } from "lucide-react"
import { BACKEND_TYPE } from "@/lib/config"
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
import { User, Notification } from "@/data/provider/types" // Updated import
import { dataProvider } from "@/data/provider" // Added import

interface NavbarProps {
  user: User | null
  notifications: Notification[]
}

export function Navbar({ user, notifications }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    // If backend is serverless, sign out via supabase client
    const backendType = BACKEND_TYPE
    if (backendType === "serverless") {
      await supabase.auth.signOut()
    } else {
      // Use dataProvider for dummy/other backends
      await dataProvider.auth.logout()
    }
    router.push("/")
    router.refresh()
  }

  const unreadCount = notifications.filter((n) => !n.is_read).length
  const isAdmin = user?.role === "superadmin"

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <span className="font-bold text-xl">SIMAORKA</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#fitur"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Fitur
            </Link>
            <Link
              href="#tentang"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Tentang
            </Link>
            <Link
              href="#eksplorasi"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Eksplorasi
            </Link>
            <Link
              href="#faq"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="#kontak"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Kontak
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {!user ? (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/auth/login">Masuk</Link>
                </Button>
                <Button asChild>
                  <Link href="/auth/sign-up">Daftar Sekarang</Link>
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
                {isAdmin && (
                  <Button variant="ghost" asChild>
                    <Link href="/admin">
                      <Shield className="mr-2 h-4 w-4" />
                      Admin
                    </Link>
                  </Button>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="h-5 w-5" />
                      {unreadCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1 text-xs">{unreadCount}</Badge>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel>Notifikasi</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {notifications.slice(0, 3).map((notif) => (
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
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar_url || "/placeholder.svg"} />
                        <AvatarFallback>{user.full_name?.charAt(0) || "U"}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                      <div className="flex flex-col">
                        <span>{user.full_name || "User"}</span>
                        <span className="text-xs text-muted-foreground font-normal">
                          {user.email}
                        </span>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <UserIcon className="mr-2 h-4 w-4" />
                        Profil
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleSignOut}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Keluar
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              href="#fitur"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Fitur
            </Link>
            <Link
              href="#tentang"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Tentang
            </Link>
            <Link
              href="#eksplorasi"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Eksplorasi
            </Link>
            <Link
              href="#faq"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              FAQ
            </Link>
            <Link
              href="#kontak"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Kontak
            </Link>
            <div className="flex flex-col gap-2 pt-4">
              {!user ? (
                <>
                  <Button variant="outline" asChild className="w-full bg-transparent">
                    <Link href="/auth/login">Masuk</Link>
                  </Button>
                  <Button asChild className="w-full">
                    <Link href="/auth/sign-up">Daftar Sekarang</Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" asChild className="w-full relative bg-transparent">
                    <Link href="/notifications">
                      <Bell className="mr-2 h-5 w-5" />
                      Notifikasi
                      {unreadCount > 0 && <Badge className="ml-2 h-5 min-w-5 px-1 text-xs">{unreadCount}</Badge>}
                    </Link>
                  </Button>
                  <Button asChild className="w-full">
                    <Link href="/dashboard">Dashboard</Link>
                  </Button>
                  {isAdmin && (
                    <Button variant="outline" asChild className="w-full bg-transparent">
                      <Link href="/admin">
                        <Shield className="mr-2 h-4 w-4" />
                        Admin Dashboard
                      </Link>
                    </Button>
                  )}
                  <Button variant="outline" onClick={handleSignOut} className="w-full bg-transparent">
                    <LogOut className="mr-2 h-4 w-4" />
                    Keluar
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
