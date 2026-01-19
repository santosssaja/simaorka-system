"use client"

import { use } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { useEvents } from "@/data/queries"
import { Calendar, MapPin, Clock, Plus, Loader2, ChevronRight } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { Event } from "@/data/provider/types"

export default function EventsPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: events = [], isLoading } = useEvents(orgId)

    // Sort by date
    const sortedEvents = [...events].sort((a, b) =>
        new Date(a.start_at).getTime() - new Date(b.start_at).getTime()
    )

    const upcomingEvents = sortedEvents.filter(e => new Date(e.start_at) > new Date())
    const pastEvents = sortedEvents.filter(e => new Date(e.start_at) <= new Date())

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Acara & Kalender"
                description="Kelola dan ikuti acara organisasi"
                actions={
                    <Button asChild>
                        <Link href={`/org/${orgId}/events/create`}>
                            <Plus className="h-4 w-4 mr-2" />
                            Buat Acara
                        </Link>
                    </Button>
                }
            />

            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : events.length === 0 ? (
                <Card className="p-12 text-center">
                    <Calendar className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Belum Ada Acara</h3>
                    <p className="text-muted-foreground mb-4">
                        Buat acara pertama untuk organisasi ini.
                    </p>
                    <Button asChild>
                        <Link href={`/org/${orgId}/events/create`}>
                            <Plus className="h-4 w-4 mr-2" />
                            Buat Acara
                        </Link>
                    </Button>
                </Card>
            ) : (
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Event List */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Upcoming Events */}
                        <div>
                            <h2 className="text-lg font-semibold mb-4">Acara Mendatang</h2>
                            {upcomingEvents.length === 0 ? (
                                <Card className="p-6 text-center text-muted-foreground">
                                    Tidak ada acara mendatang.
                                </Card>
                            ) : (
                                <div className="space-y-4">
                                    {upcomingEvents.map((event: Event) => (
                                        <Card key={event.id} className="group hover:shadow-md transition-shadow overflow-hidden">
                                            <CardContent className="p-0">
                                                <div className="flex">
                                                    <div className="w-20 bg-primary/10 flex flex-col items-center justify-center p-3 text-primary text-center flex-shrink-0">
                                                        <span className="text-2xl font-bold">
                                                            {format(new Date(event.start_at), "dd")}
                                                        </span>
                                                        <span className="text-xs uppercase">
                                                            {format(new Date(event.start_at), "MMM", { locale: idLocale })}
                                                        </span>
                                                    </div>
                                                    <div className="flex-1 p-4 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            {event.is_public ? (
                                                                <Badge variant="secondary">Publik</Badge>
                                                            ) : (
                                                                <Badge variant="outline">Internal</Badge>
                                                            )}
                                                        </div>
                                                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                                                            {event.title}
                                                        </h3>
                                                        <div className="flex flex-wrap gap-3 mt-2 text-sm text-muted-foreground">
                                                            <span className="flex items-center gap-1">
                                                                <Clock className="h-4 w-4" />
                                                                {format(new Date(event.start_at), "HH:mm")}
                                                            </span>
                                                            {event.location && (
                                                                <span className="flex items-center gap-1">
                                                                    <MapPin className="h-4 w-4" />
                                                                    {event.location}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="p-4 flex items-center">
                                                        <Button variant="ghost" size="sm" asChild>
                                                            <Link href={`/org/${orgId}/events/${event.id}`}>
                                                                Detail
                                                                <ChevronRight className="h-4 w-4 ml-1" />
                                                            </Link>
                                                        </Button>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Past Events */}
                        {pastEvents.length > 0 && (
                            <div>
                                <h2 className="text-lg font-semibold mb-4 text-muted-foreground">Acara Selesai</h2>
                                <div className="space-y-3 opacity-70">
                                    {pastEvents.slice(0, 3).map((event: Event) => (
                                        <Card key={event.id} className="p-4">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">{event.title}</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {format(new Date(event.start_at), "dd MMM yyyy", { locale: idLocale })}
                                                    </p>
                                                </div>
                                                <Badge variant="outline">Selesai</Badge>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Calendar Placeholder */}
                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Kalender</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="aspect-square bg-muted/50 rounded-lg flex items-center justify-center text-muted-foreground text-sm">
                                    Kalender bulan
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    )
}
