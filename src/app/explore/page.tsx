"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/shared/ui/button"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Input } from "@/components/shared/ui/input"
import { Badge } from "@/components/shared/ui/badge"
import { TopNav } from "@/components/layout/TopNav"
import { usePublicOrganizations } from "@/data/queries"
import {
    Search,
    Users,
    ChevronRight,
    Building2,
    X,
    MapPin,
    Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Organization } from "@/data/provider/types"

const categories = ["Semua", "Himpunan", "UKM", "BEM", "Komunitas"]

// Gradient colors for organization cards
const gradients = [
    "from-blue-500 to-indigo-600",
    "from-emerald-500 to-teal-600",
    "from-orange-500 to-amber-600",
    "from-purple-500 to-pink-600",
    "from-cyan-500 to-blue-600",
    "from-rose-500 to-red-600",
]

export default function ExplorePage() {
    const [search, setSearch] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("Semua")
    const [openMemberOnly, setOpenMemberOnly] = useState(false)

    const { data: organizations = [], isLoading } = usePublicOrganizations({
        search: search || undefined,
        category: selectedCategory !== "Semua" ? selectedCategory : undefined,
        openMember: openMemberOnly || undefined,
    })

    return (
        <div className="min-h-screen bg-muted/20">
            <TopNav />

            {/* Hero Header */}
            <div className="bg-gradient-to-br from-primary/5 via-background to-background pt-24 pb-16 border-b">
                <div className="container px-4 md:px-6">
                    <div className="max-w-3xl mx-auto text-center space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
                            <Sparkles className="w-4 h-4" />
                            Temukan Organisasimu
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
                            Eksplor Organisasi Kampus
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Temukan organisasi yang sesuai dengan minat dan bakatmu. Bergabung dan berkontribusi untuk pengembangan diri.
                        </p>

                        {/* Search Bar */}
                        <div className="relative max-w-xl mx-auto">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                type="text"
                                placeholder="Cari organisasi..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-14 pl-12 pr-4 text-lg rounded-2xl border-2 focus:border-primary"
                            />
                        </div>

                        <div className="flex justify-center pt-2">
                            <Button variant="link" asChild className="text-muted-foreground hover:text-primary">
                                <Link href="/register-org">
                                    Ingin mendaftarkan organisasi baru? Klik di sini
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-md border-b py-4">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Category Filters */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map((cat) => (
                                <Button
                                    key={cat}
                                    variant={selectedCategory === cat ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory(cat)}
                                    className="rounded-full"
                                >
                                    {cat}
                                </Button>
                            ))}
                        </div>

                        <div className="h-6 w-px bg-border hidden md:block" />

                        {/* Open Member Toggle */}
                        <Button
                            variant={openMemberOnly ? "default" : "outline"}
                            size="sm"
                            onClick={() => setOpenMemberOnly(!openMemberOnly)}
                            className="rounded-full gap-2"
                        >
                            <Users className="h-4 w-4" />
                            Buka Pendaftaran
                            {openMemberOnly && <X className="h-3 w-3" />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Organization Grid */}
            <div className="container px-4 md:px-6 py-12">
                {isLoading ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <Card key={i} className="animate-pulse">
                                <CardContent className="p-6">
                                    <div className="flex gap-4">
                                        <div className="w-16 h-16 rounded-2xl bg-muted" />
                                        <div className="flex-1 space-y-3">
                                            <div className="h-5 bg-muted rounded w-3/4" />
                                            <div className="h-4 bg-muted rounded w-full" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : organizations.length === 0 ? (
                    <div className="text-center py-20">
                        <Building2 className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Tidak Ada Hasil</h3>
                        <p className="text-muted-foreground mb-6">
                            Tidak ditemukan organisasi yang sesuai dengan filter.
                        </p>
                        <Button variant="outline" onClick={() => { setSearch(""); setSelectedCategory("Semua"); setOpenMemberOnly(false); }}>
                            Reset Filter
                        </Button>
                    </div>
                ) : (
                    <>
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-muted-foreground">
                                Menampilkan <span className="font-medium text-foreground">{organizations.length}</span> organisasi
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {organizations.map((org: Organization, index: number) => (
                                <Link key={org.id} href={`/org/${org.slug || org.id}`}>
                                    <Card className="group h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden border-0 bg-background">
                                        {/* Banner with gradient */}
                                        <div className={cn(
                                            "h-28 bg-gradient-to-br relative",
                                            gradients[index % gradients.length]
                                        )}>
                                            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                                            {org.is_open_member && (
                                                <Badge className="absolute top-3 right-3 bg-green-500 hover:bg-green-500 shadow-lg">
                                                    <Users className="h-3 w-3 mr-1" />
                                                    Buka Pendaftaran
                                                </Badge>
                                            )}
                                        </div>

                                        <CardContent className="p-6 -mt-10 relative">
                                            {/* Logo */}
                                            <div className={cn(
                                                "w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white font-bold text-xl shadow-lg mb-4 ring-4 ring-background",
                                                gradients[index % gradients.length]
                                            )}>
                                                {org.name.charAt(0)}
                                            </div>

                                            <div className="space-y-3">
                                                <div>
                                                    <Badge variant="secondary" className="mb-2 text-xs">
                                                        {org.category || "Organisasi"}
                                                    </Badge>
                                                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors line-clamp-1">
                                                        {org.name}
                                                    </h3>
                                                </div>

                                                <p className="text-sm text-muted-foreground line-clamp-2">
                                                    {org.description || "Organisasi mahasiswa"}
                                                </p>

                                                <div className="flex items-center justify-between pt-2">
                                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                        <span className="flex items-center gap-1">
                                                            <Users className="h-4 w-4" />
                                                            {org.member_count || 0} anggota
                                                        </span>
                                                        {org.location && (
                                                            <span className="flex items-center gap-1 hidden sm:flex">
                                                                <MapPin className="h-4 w-4" />
                                                                <span className="truncate max-w-[100px]">{org.location}</span>
                                                            </span>
                                                        )}
                                                    </div>
                                                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
