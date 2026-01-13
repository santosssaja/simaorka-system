import { Backend } from "@/backend"
import { notFound, redirect } from "next/navigation"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Badge } from "@/components/shared/ui/badge"
import { EmptyState } from "@/components/shared/ui/empty-state"
import { MoreVertical, UserMinus, Plus, ShieldCheck, Mail } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/shared/ui/dropdown-menu"

export const dynamic = "force-dynamic"

export default async function MembersPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const user = await Backend.auth.getUser()

    if (!user) {
        redirect("/auth/login")
    }

    const organization = await Backend.organizations.getBySlug(slug)

    if (!organization) {
        notFound()
    }

    const members = await Backend.organizations.getMembers(organization.id)

    // Check if current user is admin of this org (mock logic)
    const currentMember = members.find(m => m.user_id === user.id)
    const isAdmin = currentMember?.roles.includes("admin") || currentMember?.roles.includes("ketua")

    const getRoleBadgeVariant = (role: string) => {
        const r = role.toLowerCase()
        if (r === 'ketua' || r === 'wakil') return 'destructive'
        if (r === 'admin' || r === 'sekretaris' || r === 'bendahara') return 'default'
        return 'secondary'
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Anggota Organisasi</h1>
                    <p className="text-muted-foreground">{members.length} anggota bergabung di {organization.name}</p>
                </div>
                {isAdmin && (
                    <Button>
                        <Plus className="h-4 w-4 mr-2" /> Undang Anggota
                    </Button>
                )}
            </div>

            {members.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {members.map(member => (
                        <Card key={member.id} className="hover:shadow-sm transition-all group">
                            <CardHeader className="flex flex-row items-center gap-4 space-y-0 p-4">
                                <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
                                    <AvatarImage src={member.user?.avatar_url} />
                                    <AvatarFallback>{member.user?.full_name?.charAt(0) || "U"}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 overflow-hidden">
                                    <div className="flex items-center gap-1 mb-1">
                                        <CardTitle className="text-base truncate font-semibold">{member.user?.full_name}</CardTitle>
                                        {member.roles.some(r => ['ketua', 'admin'].includes(r.toLowerCase())) && (
                                            <ShieldCheck className="h-3 w-3 text-blue-500" />
                                        )}
                                    </div>
                                    <CardDescription className="text-xs truncate flex items-center gap-1">
                                        <Mail className="h-3 w-3" /> {member.user?.email}
                                    </CardDescription>
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {member.roles.map(role => (
                                            <Badge key={role} variant={getRoleBadgeVariant(role)} className="text-[10px] px-1.5 py-0 capitalize">
                                                {role}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                                {isAdmin && member.user_id !== user.id && (
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem className="text-destructive font-medium">
                                                <UserMinus className="mr-2 h-4 w-4" />
                                                Keluarkan dari Organisasi
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                )}
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            ) : (
                <EmptyState
                    icon={ShieldCheck}
                    title="Belum ada anggota"
                    description="Organisasi ini belum memiliki anggota."
                />
            )}
        </div>
    )
}
