"use client"

import { useRouter } from "next/navigation"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/shared/ui/select"
import { Home, Building2 } from "lucide-react"

interface OrgSwitcherProps {
    currentOrgSlug: string
    userOrgs?: { slug: string; name: string; role?: string }[]
}

export function OrgSwitcher({ currentOrgSlug, userOrgs = [] }: OrgSwitcherProps) {
    const router = useRouter()

    // Mock orgs if none provided
    const orgs = userOrgs.length > 0 ? userOrgs : [
        { slug: currentOrgSlug, name: currentOrgSlug.toUpperCase(), role: "Anggota" },
    ]

    const handleChange = (value: string) => {
        if (value === "dashboard") {
            router.push("/dashboard")
        } else {
            router.push(`/org/${value}/dashboard`)
        }
    }

    const currentOrg = orgs.find((o) => o.slug === currentOrgSlug)

    return (
        <div className="w-full">
            <Select defaultValue={currentOrgSlug} onValueChange={handleChange}>
                <SelectTrigger className="w-full h-10 border-none shadow-none font-bold text-base px-0 hover:bg-transparent focus:ring-0">
                    <SelectValue placeholder="Pilih Organisasi" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="dashboard">
                        <span className="flex items-center gap-2">
                            <Home className="w-4 h-4" />
                            Dashboard Utama
                        </span>
                    </SelectItem>
                    <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                        Organisasi Saya
                    </div>
                    {orgs.map((org) => (
                        <SelectItem key={org.slug} value={org.slug}>
                            <span className="flex items-center gap-2">
                                <Building2 className="w-4 h-4" />
                                {org.name}
                            </span>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            {currentOrg?.role && (
                <div className="text-xs text-muted-foreground px-1 -mt-1">
                    {currentOrg.role}
                </div>
            )}
        </div>
    )
}
