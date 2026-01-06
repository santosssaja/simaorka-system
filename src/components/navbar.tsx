"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, Bell, Shield, LogOut, User } from "lucide-react"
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

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const router = useRouter()
  const isDummyMode = useDummyData()

  const supabase = createClient()

  useEffect(() => {
    if (isDummyMode) {
      // Use dummy data in development
      setUser(dummyUser)
      setProfile(dummyUser)
    } else {
      // Fetch real user data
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

      // Listen for auth changes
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
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={profile?.avatar_url || "/placeholder.svg"} />
                        <AvatarFallback>{profile?.full_name?.charAt(0) || "U"}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                      <div className="flex flex-col">
                        <span>{profile?.full_name || "User"}</span>
                        <span className="text-xs text-muted-foreground font-normal">
                          {profile?.email || user?.email}
                        </span>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <User className="mr-2 h-4 w-4" />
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
