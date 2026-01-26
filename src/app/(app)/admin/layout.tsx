"use client"

import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/shared/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, FileText, CheckSquare, Settings } from "lucide-react"

const sidebarItems = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/org-requests", label: "Pengajuan", icon: FileText },
    // Add more admin links here
]

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    // TODO: Add permission check for superadmin/campus_admin role
    const pathname = usePathname()

    return (
        <div className="min-h-screen flex flex-col bg-muted/20">
            <TopNav />
            <div className="flex-1 container pt-20 pb-12 flex gap-8">
                {/* Sidebar */}
                <aside className="w-64 shrink-0 hidden md:block">
                    <div className="sticky top-24 space-y-2">
                        <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                            Admin Menu
                        </div>
                        {sidebarItems.map((item) => {
                            const Icon = item.icon
                            const isActive = pathname === item.href
                            return (
                                <Button
                                    key={item.href}
                                    variant={isActive ? "secondary" : "ghost"}
                                    asChild
                                    className="w-full justify-start gap-2"
                                >
                                    <Link href={item.href}>
                                        <Icon className="h-4 w-4" />
                                        {item.label}
                                    </Link>
                                </Button>
                            )
                        })}
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 min-w-0">
                    {children}
                </main>
            </div>
            <Footer />
        </div>
    )
}
