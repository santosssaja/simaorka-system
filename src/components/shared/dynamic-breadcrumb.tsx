"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/shared/ui/breadcrumb"
import { Fragment } from "react"

export function DynamicBreadcrumb() {
    const pathname = usePathname()
    const paths = pathname.split("/").filter((path) => path)

    // Custom mapping for nicer labels
    const labelMap: Record<string, string> = {
        "dashboard": "Dashboard",
        "organizations": "Organisasi",
        "events": "Acara",
        "announcements": "Pengumuman",
        "news": "Berita",
        "finance": "Keuangan",
        "members": "Anggota",
        "create": "Buat Baru",
        "settings": "Pengaturan",
        "notifications": "Notifikasi",
        "admin": "Admin",
        "profile": "Profil",
        "chat": "Chat",
        "discussions": "Diskusi",
        "governance": "Governance"
    }

    // If we are on dashboard root, don't show breadcrumb or just show Dashboard
    if (paths.length === 0 || (paths.length === 1 && paths[0] === "dashboard")) {
        return null
    }

    return (
        <div className="mb-6">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <Link href="/dashboard">Home</Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    {paths.map((path, index) => {
                        const isLast = index === paths.length - 1
                        const href = `/${paths.slice(0, index + 1).join("/")}`

                        // Try to format label: use map or capitalize
                        let label = labelMap[path] || path
                        // If path is a UUID-like string, maybe shorten it or call it "Detail"
                        if (path.length > 20) {
                            label = "Detail"
                        }

                        // If path is 'org' and next is an ID, we might want to skip displaying 'org' separate
                        // But for simplicity let's keep it handled linearly for now.

                        return (
                            <Fragment key={path}>
                                <BreadcrumbItem>
                                    {isLast ? (
                                        <BreadcrumbPage>{label}</BreadcrumbPage>
                                    ) : (
                                        <BreadcrumbLink asChild>
                                            <Link href={href}>{label}</Link>
                                        </BreadcrumbLink>
                                    )}
                                </BreadcrumbItem>
                                {!isLast && <BreadcrumbSeparator />}
                            </Fragment>
                        )
                    })}
                </BreadcrumbList>
            </Breadcrumb>
        </div>
    )
}
