"use client"

import { use } from "react"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { PageHeader } from "@/components/layout/PageHeader"
import { Input } from "@/components/shared/ui/input"
import { useMembers } from "@/data/queries"
import { Users, Search, MoreHorizontal, Shield, Loader2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/shared/ui/dropdown-menu"
import type { OrganizationMember } from "@/data/provider/types"

const roleLabels: Record<string, string> = {
    admin: "Admin",
    ketua: "Ketua",
    wakil_ketua: "Wakil Ketua",
    sekretaris: "Sekretaris",
    bendahara: "Bendahara",
    member: "Anggota",
}

export default function MembersPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: members = [], isLoading } = useMembers(orgId)

    // Sort by role priority
    const rolePriority = ["ketua", "wakil_ketua", "sekretaris", "bendahara", "admin", "member"]
    const sortedMembers = [...members].sort((a, b) => {
        const aRole = a.roles[0] || "member"
        const bRole = b.roles[0] || "member"
        return rolePriority.indexOf(aRole) - rolePriority.indexOf(bRole)
    })

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Anggota"
                description="Kelola anggota dan pengurus organisasi"
                actions={
                    <Button variant="outline">
                        Export Data
                    </Button>
                }
            />

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Cari anggota..." className="pl-10" />
            </div>

            {/* Members Stats */}
            <div className="flex gap-4">
                <Badge variant="secondary" className="px-3 py-1">
                    Total: {members.length} anggota
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                    Pengurus: {members.filter((m: OrganizationMember) => m.roles.some((r: string) => r !== "member")).length}
                </Badge>
            </div>

            {/* Members List */}
            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : members.length === 0 ? (
                <Card className="p-12 text-center">
                    <Users className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Belum Ada Anggota</h3>
                    <p className="text-muted-foreground">
                        Anggota akan muncul di sini setelah bergabung.
                    </p>
                </Card>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sortedMembers.map((member: OrganizationMember) => (
                        <Card key={member.id} className="group hover:shadow-md transition-shadow">
                            <CardContent className="p-4">
                                <div className="flex items-start gap-4">
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={member.user?.avatar_url} />
                                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                            {member.user?.full_name?.charAt(0) || "?"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <p className="font-medium truncate">{member.user?.full_name || "Anggota"}</p>
                                            {member.roles.includes("admin") && (
                                                <Shield className="h-4 w-4 text-primary flex-shrink-0" />
                                            )}
                                        </div>
                                        <p className="text-sm text-muted-foreground truncate">{member.position || "Anggota"}</p>
                                        <div className="flex flex-wrap gap-1 mt-2">
                                            {member.roles.map(role => (
                                                <Badge key={role} variant="secondary" className="text-xs">
                                                    {roleLabels[role] || role}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>Lihat Profil</DropdownMenuItem>
                                            <DropdownMenuItem>Ubah Jabatan</DropdownMenuItem>
                                            <DropdownMenuItem>Ubah Role</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">Keluarkan</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
