"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Megaphone, Calendar, MoreHorizontal, Bell } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/shared/ui/sheet"
import { WalletConnect } from "../shared/web3/WalletConnect"

interface MobileBottomNavProps {
    className?: string
    unreadCount?: number
}

export function MobileBottomNav({ className, unreadCount = 0 }: MobileBottomNavProps) {
    const pathname = usePathname()

    // Detect org context
    const orgMatch = pathname.match(/^\/org\/([^\/]+)/)
    const currentOrgSlug = orgMatch ? orgMatch[1] : null

    const navItems = currentOrgSlug
        ? [
            { href: `/org/${currentOrgSlug}/dashboard`, label: "Home", icon: Home },
            { href: `/org/${currentOrgSlug}/announcements`, label: "Pengumuman", icon: Megaphone },
            { href: `/org/${currentOrgSlug}/events`, label: "Kalender", icon: Calendar },
        ]
        : [
            { href: "/dashboard", label: "Home", icon: Home },
            { href: "/notifications", label: "Notifikasi", icon: Bell, badge: unreadCount },
            { href: "/explore", label: "Eksplor", icon: Calendar },
        ]

    const moreItems = currentOrgSlug
        ? [
            { href: `/org/${currentOrgSlug}/discussions`, label: "Diskusi" },
            { href: `/org/${currentOrgSlug}/chat`, label: "Chat" },
            { href: `/org/${currentOrgSlug}/members`, label: "Anggota" },
            { href: `/org/${currentOrgSlug}/documents`, label: "Dokumen" },
            { href: `/org/${currentOrgSlug}/finance`, label: "Keuangan" },
            { href: "/dashboard", label: "Dashboard Utama" },
        ]
        : [
            { href: "/profile", label: "Profil" },
            { href: "/settings", label: "Pengaturan" },
        ]

    return (
        <nav
            className={cn(
                "fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border",
                className
            )}
        >
            <div className="flex items-center justify-around h-16 px-2">
                {navItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors relative",
                                isActive ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            <span className="text-xs font-medium">{item.label}</span>
                            {"badge" in item && item.badge && item.badge > 0 && (
                                <span className="absolute top-1 right-1 bg-destructive text-destructive-foreground text-xs w-4 h-4 rounded-full flex items-center justify-center">
                                    {item.badge > 9 ? "9+" : item.badge}
                                </span>
                            )}
                        </Link>
                    )
                })}

                {/* More Menu */}
                <Sheet>
                    <SheetTrigger asChild>
                        <button className="flex flex-col items-center justify-center gap-1 px-3 py-2 text-muted-foreground">
                            <MoreHorizontal className="h-5 w-5" />
                            <span className="text-xs font-medium">Lainnya</span>
                        </button>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="h-auto max-h-[75vh]">
                        <div className="py-4 space-y-4">
                            <div className="flex justify-center border-b pb-4">
                                <WalletConnect />
                            </div>
                            <div className="space-y-2">
                                {moreItems.map((item) => (
                                    <SheetClose key={item.href} asChild>
                                        <Link
                                            href={item.href}
                                            className="block px-4 py-3 rounded-lg text-base font-medium hover:bg-accent transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    </SheetClose>
                                ))}
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </nav>
    )
}
