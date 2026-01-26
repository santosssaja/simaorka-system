"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/shared/ui/button"
import { Menu, User, LogOut, LayoutDashboard } from "lucide-react"
import { useState, useEffect } from "react"
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from "@/components/shared/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/shared/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { useMe } from "@/data/queries"
import { dataProvider } from "@/data/provider"
import { useRouter } from "next/navigation"

const navItems = [
    { href: "/explore", label: "Eksplor" },
    { href: "/news", label: "Berita" },
    { href: "/events", label: "Acara" },
    { href: "/about", label: "Tentang" },
]

export function TopNav({ transparent = true, isScrolled: customIsScrolled }: { transparent?: boolean; isScrolled?: boolean }) {
    const pathname = usePathname()
    const router = useRouter()
    const [internalIsScrolled, setInternalIsScrolled] = useState(false)
    const { data: user, isLoading } = useMe()

    const isScrolled = customIsScrolled ?? internalIsScrolled

    useEffect(() => {
        const handleScroll = () => {
            setInternalIsScrolled(window.scrollY > 10)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const handleLogout = async () => {
        await dataProvider.auth.logout()
        router.push("/")
        router.refresh()
    }

    const isLoggedIn = !!user && !isLoading

    // Dynamic text color based on transparency state
    // If transparent and NOT scrolled:
    // - default: white text (for dark backgrounds like Hero)
    // - inverse: dark text (for light backgrounds like Login)
    const isTransparentState = transparent && !isScrolled

    // Determine the base text color class
    // If we have a custom "inverse" transparency mode (e.g. for white pages), use dark text
    const textBaseClass = (transparent && customIsScrolled === undefined && pathname !== "/")
        ? "text-muted-foreground hover:text-foreground" // Default for non-home pages if transparent
        : isTransparentState
            ? "text-white hover:text-white/80"
            : "text-muted-foreground hover:text-foreground"

    const activeBaseClass = (transparent && customIsScrolled === undefined && pathname !== "/")
        ? "bg-primary/10 text-primary"
        : isTransparentState
            ? "bg-white/20 text-white"
            : "bg-primary/10 text-primary"

    return (
        <header
            className={cn(
                "w-full transition-all duration-300 z-50",
                isScrolled
                    ? "fixed top-0 bg-background/95 backdrop-blur-md border-b shadow-sm"
                    : "fixed top-0 bg-transparent border-transparent"
            )}
        >
            <div className="container mx-auto px-4">
                <nav className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 bg-primary/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow border border-primary/20">
                            <span className={cn("font-bold text-lg", textBaseClass.includes("text-white") ? "text-white" : "text-primary")}>S</span>
                        </div>
                        <span className={cn("font-bold text-xl hidden sm:block", textBaseClass.includes("text-white") ? "text-white" : "text-foreground")}>SIMAORKA</span>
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
                                        ? activeBaseClass
                                        : textBaseClass
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-3">
                        {isLoggedIn ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className={cn("relative h-9 px-2 gap-2", textBaseClass.includes("text-white") ? "text-white hover:bg-white/20 hover:text-white" : "")}>
                                        <Avatar className="h-7 w-7 border-2 border-primary/10">
                                            <AvatarImage src={user.avatar_url} />
                                            <AvatarFallback className="text-xs">
                                                {user.full_name?.charAt(0) || "U"}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className="hidden sm:inline text-sm font-medium">
                                            {user.full_name || user.email?.split("@")[0] || "User"}
                                        </span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                    <DropdownMenuItem asChild>
                                        <Link href="/dashboard" className="gap-2">
                                            <LayoutDashboard className="h-4 w-4" />
                                            Dashboard
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href="/profile" className="gap-2">
                                            <User className="h-4 w-4" />
                                            Profil
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handleLogout} className="gap-2 text-destructive">
                                        <LogOut className="h-4 w-4" />
                                        Keluar
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    asChild
                                    className={cn("hidden sm:inline-flex", textBaseClass.includes("text-white") ? "text-white hover:bg-white/20 hover:text-white" : "")}
                                >
                                    <Link href="/auth/login">Masuk</Link>
                                </Button>
                                <Button size="sm" asChild className={cn(textBaseClass.includes("text-white") ? "bg-white text-primary hover:bg-white/90" : "")}>
                                    <Link href="/auth/register">Daftar</Link>
                                </Button>
                            </>
                        )}

                        {/* Mobile Menu */}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className={cn("md:hidden", textBaseClass.includes("text-white") ? "text-white hover:bg-white/20 hover:text-white" : "")}>
                                    <Menu className="h-5 w-5" />
                                    <span className="sr-only">Menu</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-72">
                                <SheetHeader>
                                    <SheetTitle className="text-left">Menu</SheetTitle>
                                </SheetHeader>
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
                                        {isLoggedIn ? (
                                            <>
                                                <SheetClose asChild>
                                                    <Link href="/dashboard" className="flex items-center gap-2 px-4 py-3 rounded-lg hover:bg-accent">
                                                        <LayoutDashboard className="h-4 w-4" />
                                                        Dashboard
                                                    </Link>
                                                </SheetClose>
                                                <SheetClose asChild>
                                                    <Button variant="ghost" className="w-full justify-start text-destructive" onClick={handleLogout}>
                                                        <LogOut className="h-4 w-4 mr-2" />
                                                        Keluar
                                                    </Button>
                                                </SheetClose>
                                            </>
                                        ) : (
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
