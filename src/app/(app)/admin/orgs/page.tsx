"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { PageHeader } from "@/components/layout/PageHeader"
import { Input } from "@/components/shared/ui/input"
import { usePublicOrganizations } from "@/data/queries"
import { Building2, Search, Users, Settings, MoreHorizontal, Loader2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/shared/ui/dropdown-menu"
import type { Organization } from "@/data/provider/types"

export default function AdminOrgsPage() {
    const { data: organizations = [], isLoading } = usePublicOrganizations()

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Kelola Organisasi"
                description="Daftar semua organisasi di platform"
            />

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Cari organisasi..." className="pl-10" />
            </div>

            {/* Stats */}
            <div className="flex gap-4 flex-wrap">
                <Badge variant="secondary" className="px-3 py-1">
                    Total: {organizations.length} organisasi
                </Badge>
                <Badge variant="outline" className="px-3 py-1 text-green-600 border-green-200">
                    Aktif: {organizations.filter(o => o.status === "active").length}
                </Badge>
            </div>

            {/* Organizations Table */}
            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : organizations.length === 0 ? (
                <Card className="p-12 text-center">
                    <Building2 className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Belum Ada Organisasi</h3>
                    <p className="text-muted-foreground">
                        Belum ada organisasi yang terdaftar di platform.
                    </p>
                </Card>
            ) : (
                <div className="space-y-3">
                    {organizations.map((org: Organization) => (
                        <Card key={org.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-4">
                                <div className="flex items-center gap-4">
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={org?.logo_url} />
                                        <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                            {org?.name?.charAt(0) || "?"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-semibold truncate">{org.name}</h3>
                                            <Badge
                                                variant={org.status === "active" ? "default" : "secondary"}
                                                className={org.status === "active" ? "bg-green-500" : ""}
                                            >
                                                {org.status === "active" ? "Aktif" : org.status}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground truncate">{org.description}</p>
                                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                                <Users className="h-3 w-3" />
                                                {org.member_count || 0} anggota
                                            </span>
                                            <span>/{org.slug}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/org/${org.slug}`}>Lihat</Link>
                                        </Button>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="sm">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Settings className="h-4 w-4 mr-2" />
                                                    Pengaturan
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>Ubah Status</DropdownMenuItem>
                                                <DropdownMenuItem>Lihat Anggota</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">Suspend</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
