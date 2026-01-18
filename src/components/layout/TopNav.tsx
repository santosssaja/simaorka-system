"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/shared/ui/button"
import { Menu, X, Search, User } from "lucide-react"
import { useState, useEffect } from "react"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/shared/ui/sheet"
import { cn } from "@/lib/utils"

const navItems = [
    { href: "/explore", label: "Eksplor" },
    { href: "/news", label: "Berita" },
    { href: "/events", label: "Acara" },
    { href: "/about", label: "Tentang" },
]

interface TopNavProps {
    isLoggedIn?: boolean
    userName?: string
}

export function TopNav({ isLoggedIn = false, userName }: TopNavProps) {
    const pathname = usePathname()
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full transition-all duration-300",
                isScrolled
                    ? "bg-background/95 backdrop-blur-md border-b shadow-sm"
                    : "bg-transparent"
            )}
        >
            <div className="container mx-auto px-4">
                <nav className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                            <span className="text-primary-foreground font-bold text-lg">S</span>
                        </div>
                        <span className="font-bold text-xl hidden sm:block">SIMAORKA</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                                    pathname === item.href
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-3">
                        {isLoggedIn ? (
                            <Button variant="outline" size="sm" asChild>
                                <Link href="/dashboard">
                                    <User className="h-4 w-4 mr-2" />
                                    {userName || "Dashboard"}
                                </Link>
                            </Button>
                        ) : (
                            <>
                                <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
                                    <Link href="/auth/login">Masuk</Link>
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href="/auth/register">Daftar</Link>
                                </Button>
                            </>
                        )}

                        {/* Mobile Menu */}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="md:hidden">
                                    <Menu className="h-5 w-5" />
                                    <span className="sr-only">Menu</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-72">
                                <div className="flex flex-col gap-4 mt-8">
                                    {navItems.map((item) => (
                                        <SheetClose key={item.href} asChild>
                                            <Link
                                                href={item.href}
                                                className={cn(
                                                    "px-4 py-3 rounded-lg text-base font-medium transition-colors",
                                                    pathname === item.href
                                                        ? "bg-primary/10 text-primary"
                                                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                                                )}
                                            >
                                                {item.label}
                                            </Link>
                                        </SheetClose>
                                    ))}
                                    <div className="border-t pt-4 mt-4">
                                        {!isLoggedIn && (
                                            <SheetClose asChild>
                                                <Button className="w-full" asChild>
                                                    <Link href="/auth/login">Masuk</Link>
                                                </Button>
                                            </SheetClose>
                                        )}
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </nav>
            </div>
        </header>
    )
}
