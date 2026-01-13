import { Backend } from "@/backend"
import { notFound, redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { EmptyState } from "@/components/shared/ui/empty-state"
import { Calendar, MapPin, Plus, Clock } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function EventsPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const user = await Backend.auth.getUser()
    if (!user) redirect("/auth/login")

    const organization = await Backend.organizations.getBySlug(slug)
    if (!organization) notFound()

    const events = await Backend.events.list(organization.id)

    // Check permission (simplified)
    const members = await Backend.organizations.getMembers(organization.id)
    const member = members.find(m => m.user_id === user.id)
    const canCreate = member && (member.roles.includes('admin') || member.roles.includes('ketua') || member.roles.includes('acara'))

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Agenda & Acara</h1>
                {canCreate && (
                    <Button>
                        <Plus className="w-4 h-4 mr-2" /> Buat Acara
                    </Button>
                )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {events.length > 0 ? (
                    events.map((event) => (
                        <Card key={event.id}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-lg">{event.title}</CardTitle>
                                        <div className="flex items-center text-xs text-muted-foreground gap-2 mt-1">
                                            <Badge variant={event.is_public ? "default" : "secondary"}>{event.is_public ? 'Publik' : 'Internal'}</Badge>
                                        </div>
                                    </div>
                                    <div className="text-center min-w-[3rem] p-2 bg-muted rounded-md pointer-events-none">
                                        <div className="text-xs uppercase font-bold text-muted-foreground">{new Date(event.start_at).toLocaleString('default', { month: 'short' })}</div>
                                        <div className="text-xl font-bold">{new Date(event.start_at).getDate()}</div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                    <span>{new Date(event.start_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    <span>{event.location}</span>
                                </div>
                                <p className="text-sm mt-3 line-clamp-2">{event.description}</p>
                            </CardContent>
                            <CardFooter>
                                <Button variant="outline" className="w-full">Lihat Detail</Button>
                            </CardFooter>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full">
                        <EmptyState
                            icon={Calendar}
                            title="Belum ada acara"
                            description="Belum ada agenda kegiatan yang dijadwalkan."
                            action={canCreate ? { label: "Jadwalkan Acara", onClick: () => { } } : undefined}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}
