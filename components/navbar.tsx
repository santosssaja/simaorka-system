"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Bell, Shield } from 'lucide-react'
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const unreadCount = 3
  const isAdmin = true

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
            <Link href="#fitur" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Fitur
            </Link>
            <Link href="#tentang" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Tentang
            </Link>
            <Link href="#eksplorasi" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Eksplorasi
            </Link>
            <Link href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </Link>
            <Link href="#kontak" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Kontak
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <SignedOut>
              <Button variant="ghost" asChild>
                <Link href="/sign-in">Masuk</Link>
              </Button>
              <Button asChild>
                <Link href="/sign-up">Daftar Sekarang</Link>
              </Button>
            </SignedOut>
            <SignedIn>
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
                      <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1 text-xs">
                        {unreadCount}
                      </Badge>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel>Notifikasi</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/notifications" className="flex flex-col items-start gap-1 py-3">
                      <span className="font-medium">Pengajuan Jabatan Baru</span>
                      <span className="text-xs text-muted-foreground">Siti mengajukan diri sebagai Sekretaris</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/notifications" className="flex flex-col items-start gap-1 py-3">
                      <span className="font-medium">Reminder: Acara Besok</span>
                      <span className="text-xs text-muted-foreground">Workshop Arduino Dasar</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/notifications" className="flex flex-col items-start gap-1 py-3">
                      <span className="font-medium">Pengumuman Baru</span>
                      <span className="text-xs text-muted-foreground">Rapat koordinasi BEM</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/notifications" className="w-full text-center text-primary">
                      Lihat Semua Notifikasi
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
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
              <SignedOut>
                <Button variant="outline" asChild className="w-full">
                  <Link href="/sign-in">Masuk</Link>
                </Button>
                <Button asChild className="w-full">
                  <Link href="/sign-up">Daftar Sekarang</Link>
                </Button>
              </SignedOut>
              <SignedIn>
                <Button variant="outline" asChild className="w-full relative">
                  <Link href="/notifications">
                    <Bell className="mr-2 h-5 w-5" />
                    Notifikasi
                    {unreadCount > 0 && (
                      <Badge className="ml-2 h-5 min-w-5 px-1 text-xs">
                        {unreadCount}
                      </Badge>
                    )}
                  </Link>
                </Button>
                <Button asChild className="w-full">
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
                {isAdmin && (
                  <Button variant="outline" asChild className="w-full">
                    <Link href="/admin">
                      <Shield className="mr-2 h-4 w-4" />
                      Admin Dashboard
                    </Link>
                  </Button>
                )}
              </SignedIn>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
