"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, Home } from "lucide-react"
import { cn } from "@/lib/utils"

interface BreadcrumbsProps {
    className?: string
    items?: { label: string; href?: string }[]
}

export function Breadcrumbs({ className, items }: BreadcrumbsProps) {
    const pathname = usePathname()

    // Auto-generate breadcrumbs from pathname if items not provided
    const breadcrumbs = items || generateBreadcrumbs(pathname)

    if (breadcrumbs.length === 0) return null

    return (
        <nav className={cn("flex items-center text-sm", className)} aria-label="Breadcrumb">
            <Link
                href="/dashboard"
                className="text-muted-foreground hover:text-foreground transition-colors"
            >
                <Home className="h-4 w-4" />
                <span className="sr-only">Home</span>
            </Link>

            {breadcrumbs.map((item, index) => (
                <div key={index} className="flex items-center">
                    <ChevronRight className="h-4 w-4 mx-2 text-muted-foreground/50" />
                    {item.href && index < breadcrumbs.length - 1 ? (
                        <Link
                            href={item.href}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {item.label}
                        </Link>
                    ) : (
                        <span className="font-medium text-foreground">{item.label}</span>
                    )}
                </div>
            ))}
        </nav>
    )
}

function generateBreadcrumbs(pathname: string): { label: string; href?: string }[] {
    const segments = pathname.split("/").filter(Boolean)
    const breadcrumbs: { label: string; href?: string }[] = []

    // Map common segment names to labels
    const labelMap: Record<string, string> = {
        org: "Organisasi",
        dashboard: "Dashboard",
        announcements: "Pengumuman",
        events: "Acara",
        members: "Anggota",
        finance: "Keuangan",
        documents: "Dokumen",
        discussions: "Diskusi",
        chat: "Chat",
        votes: "Voting",
        settings: "Pengaturan",
        applications: "Pendaftar",
        admin: "Admin",
        orgs: "Organisasi",
        stats: "Statistik",
        explore: "Eksplor",
        news: "Berita",
        profile: "Profil",
        notifications: "Notifikasi",
    }

    let currentPath = ""
    for (let i = 0; i < segments.length; i++) {
        const segment = segments[i]
        currentPath += `/${segment}`

        // Skip "org" as it's just a container
        if (segment === "org") continue

        // Check if this is a dynamic segment (slug or id)
        const prevSegment = segments[i - 1]
        if (prevSegment === "org" || prevSegment === "[slug]" || prevSegment === "[id]") {
            // This is likely an org slug, capitalize it
            breadcrumbs.push({
                label: segment.toUpperCase(),
                href: i < segments.length - 1 ? currentPath : undefined,
            })
        } else {
            breadcrumbs.push({
                label: labelMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1),
                href: i < segments.length - 1 ? currentPath : undefined,
            })
        }
    }

    return breadcrumbs
}
