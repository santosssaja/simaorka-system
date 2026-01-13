import { Backend } from "@/backend"
import { notFound, redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { EmptyState } from "@/components/shared/ui/empty-state"
import { Megaphone, Plus } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function AnnouncementsPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const user = await Backend.auth.getUser()
    if (!user) redirect("/auth/login")

    const organization = await Backend.organizations.getBySlug(slug)
    if (!organization) notFound()

    const announcements = await Backend.announcements.list(organization.id)

    // Check permission (simplified)
    const members = await Backend.organizations.getMembers(organization.id)
    const member = members.find(m => m.user_id === user.id)
    const canCreate = member && (member.roles.includes('admin') || member.roles.includes('ketua') || member.roles.includes('sekretaris'))

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Pengumuman</h1>
                {canCreate && (
                    <Button>
                        <Plus className="w-4 h-4 mr-2" /> Buat Pengumuman
                    </Button>
                )}
            </div>

            <div className="space-y-4">
                {announcements.length > 0 ? (
                    announcements.map((ann) => (
                        <Card key={ann.id}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-lg">{ann.title}</CardTitle>
                                    <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                                        {new Date(ann.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground whitespace-pre-line">{ann.content}</p>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <EmptyState
                        icon={Megaphone}
                        title="Belum ada pengumuman"
                        description="Organisasi ini belum memposting pengumuman apapun."
                        action={canCreate ? { label: "Buat Pengumuman Baru", onClick: () => { } } : undefined}
                    />
                )}
            </div>
        </div>
    )
}
