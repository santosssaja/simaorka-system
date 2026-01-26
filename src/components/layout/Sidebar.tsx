"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/shared/ui/button"
import { WalletConnect } from "../shared/web3/WalletConnect"
import {
    LayoutDashboard,
    Users,
    Calendar,
    Megaphone,
    MessageSquare,
    MessageCircle,
    FileText,
    CreditCard,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Home,
    Bell,
    Shield,
    Vote,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { OrgSwitcher } from "./OrgSwitcher"
import { useLogout } from "@/data/queries"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/shared/ui/dropdown-menu"

interface SidebarProps {
    isOpen: boolean
    setIsOpen: (open: boolean) => void
    user?: { id: string; full_name?: string; email?: string; avatar_url?: string; role?: string } | null
    unreadCount?: number
    className?: string
}

export function Sidebar({ isOpen, setIsOpen, user, unreadCount = 0, className }: SidebarProps) {
    const pathname = usePathname()
    const router = useRouter()

    // Detect org context from path
    const orgMatch = pathname.match(/^\/org\/([^\/]+)/)
    const currentOrgSlug = orgMatch ? orgMatch[1] : null

    const isAdmin = user?.role === "superadmin"

    // Global nav items (when not in org context)
    const globalNavItems = [
        { href: "/dashboard", label: "Dashboard", icon: Home },
        { href: "/explore", label: "Eksplor Organisasi", icon: Users },
        { href: "/events", label: "Kalender Global", icon: Calendar },
    ]

    // Org-specific nav items
    const orgNavItems = currentOrgSlug
        ? [
            { href: `/org/${currentOrgSlug}/dashboard`, label: "Dashboard", icon: LayoutDashboard },
            { href: `/org/${currentOrgSlug}/announcements`, label: "Pengumuman", icon: Megaphone },
            { href: `/org/${currentOrgSlug}/news`, label: "Berita", icon: FileText },
            { href: `/org/${currentOrgSlug}/events`, label: "Acara & Kalender", icon: Calendar },
            { href: `/org/${currentOrgSlug}/discussions`, label: "Diskusi", icon: MessageSquare },
            { href: `/org/${currentOrgSlug}/chat`, label: "Chat", icon: MessageCircle },
            { href: `/org/${currentOrgSlug}/members`, label: "Anggota", icon: Users },
        ]
        : []

    // Admin org items
    const adminOrgItems = currentOrgSlug
        ? [
            { href: `/org/${currentOrgSlug}/applications`, label: "Pendaftar", icon: Users },
            { href: `/org/${currentOrgSlug}/finance`, label: "Keuangan", icon: CreditCard },
            { href: `/org/${currentOrgSlug}/documents`, label: "Dokumen", icon: FileText },
            { href: `/org/${currentOrgSlug}/votes`, label: "Voting", icon: Vote },
            { href: `/org/${currentOrgSlug}/settings`, label: "Pengaturan", icon: Settings },
        ]
        : []

    // Campus admin items
    const campusAdminItems = [
        { href: "/admin/orgs", label: "Organisasi", icon: Users },
        { href: "/admin/org-requests", label: "Pengajuan", icon: FileText },
        { href: "/admin/stats", label: "Statistik", icon: LayoutDashboard },
        { href: "/admin/audit-logs", label: "Audit Log", icon: FileText },
    ]

    // ... const router ...
    const logoutMutation = useLogout()

    const handleLogout = async () => {
        logoutMutation.mutate()
    }

    const navItems = currentOrgSlug ? orgNavItems : globalNavItems

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 z-40 h-screen bg-background border-r border-border transition-all duration-300 flex flex-col",
                isOpen ? "w-64" : "w-20",
                className
            )}
        >
            {/* Header */}
            <div className="h-16 border-b border-border flex items-center px-4 gap-2">
                {isOpen ? (
                    currentOrgSlug ? (
                        <OrgSwitcher currentOrgSlug={currentOrgSlug} />
                    ) : (
                        <Link href="/dashboard" className="flex items-center gap-2 w-full">
                            <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-primary-foreground font-bold text-lg">S</span>
                            </div>
                            <span className="font-bold text-xl">SIMAORKA</span>
                        </Link>
                    )
                ) : (
                    <div className="w-full flex justify-center">
                        <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center">
                            <span className="text-primary-foreground font-bold text-lg">
                                {currentOrgSlug ? currentOrgSlug.charAt(0).toUpperCase() : "S"}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4 px-2">
                {/* Main Nav */}
                <div className="space-y-1">
                    {currentOrgSlug && isOpen && (
                        <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Menu Organisasi
                        </div>
                    )}
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-md"
                                        : "text-muted-foreground hover:text-foreground hover:bg-accent",
                                    !isOpen && "justify-center"
                                )}
                                title={!isOpen ? item.label : undefined}
                            >
                                <Icon className="h-5 w-5 flex-shrink-0" />
                                {isOpen && <span>{item.label}</span>}
                            </Link>
                        )
                    })}
                </div>

                {/* Admin Org Section */}
                {currentOrgSlug && adminOrgItems.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-border space-y-1">
                        {isOpen && (
                            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                Admin
                            </div>
                        )}
                        {adminOrgItems.map((item) => {
                            const Icon = item.icon
                            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                                        isActive
                                            ? "bg-primary text-primary-foreground shadow-md"
                                            : "text-muted-foreground hover:text-foreground hover:bg-accent",
                                        !isOpen && "justify-center"
                                    )}
                                    title={!isOpen ? item.label : undefined}
                                >
                                    <Icon className="h-5 w-5 flex-shrink-0" />
                                    {isOpen && <span>{item.label}</span>}
                                </Link>
                            )
                        })}
                    </div>
                )}

                {/* Back to Dashboard */}
                {currentOrgSlug && (
                    <div className="mt-4 pt-4 border-t border-border">
                        <Link
                            href="/dashboard"
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-all",
                                !isOpen && "justify-center"
                            )}
                        >
                            <Home className="h-5 w-5 flex-shrink-0" />
                            {isOpen && <span>Dashboard Utama</span>}
                        </Link>
                    </div>
                )}

                {/* Campus Admin */}
                {isAdmin && (
                    <div className="mt-6 pt-6 border-t border-border space-y-1">
                        {isOpen && (
                            <div className="px-3 py-2 text-xs font-semibold text-destructive uppercase tracking-wider">
                                Admin Kampus
                            </div>
                        )}
                        {campusAdminItems.map((item) => {
                            const Icon = item.icon
                            const isActive = pathname.startsWith(item.href)
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                                        isActive
                                            ? "bg-destructive text-destructive-foreground"
                                            : "text-muted-foreground hover:text-foreground hover:bg-accent",
                                        !isOpen && "justify-center"
                                    )}
                                    title={!isOpen ? item.label : undefined}
                                >
                                    <Icon className="h-5 w-5 flex-shrink-0" />
                                    {isOpen && <span>{item.label}</span>}
                                </Link>
                            )
                        })}
                    </div>
                )}
            </nav>

            {/* Footer - User Menu */}
            <div className="border-t border-border p-2 space-y-2">
                <div className={cn("flex justify-center", !isOpen && "px-0")}>
                    <WalletConnect />
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            className={cn("w-full justify-start", !isOpen && "justify-center px-0")}
                        >
                            <Avatar className="h-8 w-8 flex-shrink-0">
                                <AvatarImage src={user?.avatar_url} />
                                <AvatarFallback>{user?.full_name?.charAt(0) || "U"}</AvatarFallback>
                            </Avatar>
                            {isOpen && (
                                <div className="ml-3 flex flex-col items-start text-left overflow-hidden">
                                    <span className="text-sm font-medium truncate w-full">
                                        {user?.full_name || "User"}
                                    </span>
                                    <span className="text-xs text-muted-foreground truncate w-full">
                                        {user?.email}
                                    </span>
                                </div>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" side="right" className="w-56">
                        <DropdownMenuLabel>
                            <div className="flex flex-col">
                                <span>{user?.full_name || "User"}</span>
                                <span className="text-xs text-muted-foreground font-normal">{user?.email}</span>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link href="/profile">
                                <Settings className="mr-2 h-4 w-4" />
                                Pengaturan
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href="/notifications">
                                <Bell className="mr-2 h-4 w-4" />
                                Notifikasi
                                {unreadCount > 0 && (
                                    <span className="ml-auto bg-destructive text-destructive-foreground text-xs px-1.5 py-0.5 rounded-full">
                                        {unreadCount}
                                    </span>
                                )}
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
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
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </Button>
        </aside>
    )
}
