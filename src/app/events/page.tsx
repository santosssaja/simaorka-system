"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { TopNav } from "@/components/layout/TopNav"
import { useGlobalEvents } from "@/data/queries"
import { Calendar, MapPin, Clock, ChevronRight, Filter } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { Event } from "@/data/provider/types"

export default function GlobalEventsPage() {
    const { data: events = [], isLoading } = useGlobalEvents()

    // Group events by month
    const groupedEvents = events.reduce<Record<string, Event[]>>((acc, event) => {
        const month = format(new Date(event.start_at), "MMMM yyyy", { locale: idLocale })
        if (!acc[month]) acc[month] = []
        acc[month].push(event)
        return acc
    }, {})

    return (
        <div className="min-h-screen bg-muted/20">
            <TopNav />

            {/* Hero */}
            <div className="bg-gradient-to-br from-primary/5 via-background to-background py-12 border-b">
                <div className="container px-4">
                    <div className="max-w-2xl">
                        <h1 className="text-3xl font-bold mb-4">Kalender Acara</h1>
                        <p className="text-muted-foreground">
                            Temukan semua acara publik dari berbagai organisasi kampus. Jangan lewatkan kesempatan untuk belajar dan berkembang!
                        </p>
                    </div>
                </div>
            </div>

            {/* Events List */}
            <div className="container px-4 py-8">
                {isLoading ? (
                    <div className="space-y-6">
                        {[1, 2, 3].map(i => (
                            <Card key={i} className="animate-pulse">
                                <CardContent className="p-6">
                                    <div className="flex gap-6">
                                        <div className="w-20 h-20 bg-muted rounded-xl" />
                                        <div className="flex-1 space-y-3">
                                            <div className="h-5 bg-muted rounded w-1/3" />
                                            <div className="h-4 bg-muted rounded w-2/3" />
                                            <div className="h-4 bg-muted rounded w-1/2" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : events.length === 0 ? (
                    <Card className="p-12 text-center">
                        <Calendar className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Belum Ada Acara</h3>
                        <p className="text-muted-foreground mb-6">
                            Belum ada acara publik yang dijadwalkan saat ini.
                        </p>
                        <Button asChild>
                            <Link href="/explore">Eksplor Organisasi</Link>
                        </Button>
                    </Card>
                ) : (
                    <div className="space-y-8">
                        {Object.entries(groupedEvents).map(([month, monthEvents]) => (
                            <div key={month}>
                                <h2 className="text-lg font-semibold mb-4 capitalize">{month}</h2>
                                <div className="space-y-4">
                                    {monthEvents.map((event: Event) => (
                                        <Card key={event.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                                            <CardContent className="p-0">
                                                <div className="flex">
                                                    {/* Date Block */}
                                                    <div className="w-24 bg-gradient-to-br from-primary/20 to-purple-500/20 flex flex-col items-center justify-center p-4 text-center flex-shrink-0">
                                                        <span className="text-3xl font-bold text-primary">
                                                            {format(new Date(event.start_at), "dd")}
                                                        </span>
                                                        <span className="text-sm text-muted-foreground uppercase">
                                                            {format(new Date(event.start_at), "EEE", { locale: idLocale })}
                                                        </span>
                                                    </div>

                                                    {/* Content */}
                                                    <div className="flex-1 p-4 min-w-0">
                                                        <div className="flex items-start justify-between gap-4">
                                                            <div className="min-w-0">
                                                                <div className="flex items-center gap-2 mb-1">
                                                                    {event.is_public && (
                                                                        <Badge variant="secondary" className="text-xs">Publik</Badge>
                                                                    )}
                                                                </div>
                                                                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors truncate">
                                                                    {event.title}
                                                                </h3>
                                                                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                                                                    {event.description?.replace(/<[^>]*>/g, ' ').substring(0, 150) || ''}
                                                                </p>
                                                                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                                                                    <span className="flex items-center gap-1">
                                                                        <Clock className="h-4 w-4" />
                                                                        {format(new Date(event.start_at), "HH:mm")} - {format(new Date(event.end_at), "HH:mm")}
                                                                    </span>
                                                                    {event.location && (
                                                                        <span className="flex items-center gap-1">
                                                                            <MapPin className="h-4 w-4" />
                                                                            {event.location}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <Button variant="ghost" size="sm" className="flex-shrink-0" asChild>
                                                                <Link href={`/events/${event.id}`}>
                                                                    Detail
                                                                    <ChevronRight className="h-4 w-4 ml-1" />
                                                                </Link>
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
