"use client"

import { use } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { dataProvider } from "@/data/provider"
import { ArrowLeft, Calendar, Clock, MapPin, Users, Globe, Share2, Loader2, Building2 } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import { useQuery } from "@tanstack/react-query"

export default function PublicEventDetailPage({ params }: { params: Promise<{ eventId: string }> }) {
    const { eventId } = use(params)

    // Find event from global events
    const { data: events = [], isLoading } = useQuery({
        queryKey: ["events", "global"],
        queryFn: () => dataProvider.events.listGlobal(),
    })

    const event = events.find((e) => e.id === eventId)

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col">
                <TopNav />
                <main className="flex-1 flex justify-center items-center">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </main>
                <Footer />
            </div>
        )
    }

    if (!event) {
        return (
            <div className="min-h-screen flex flex-col">
                <TopNav />
                <main className="flex-1 flex items-center justify-center p-4">
                    <Card className="max-w-md w-full text-center p-8">
                        <Calendar className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold mb-2">Acara Tidak Ditemukan</h2>
                        <p className="text-muted-foreground mb-4">
                            Acara yang Anda cari tidak ditemukan atau telah dihapus.
                        </p>
                        <Button asChild>
                            <Link href="/events">
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Kembali ke Daftar Acara
                            </Link>
                        </Button>
                    </Card>
                </main>
                <Footer />
            </div>
        )
    }

    const startDate = new Date(event.start_at)
    const endDate = new Date(event.end_at)
    const isPast = startDate < new Date()

    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container max-w-4xl px-4 py-8 pb-16 mx-auto">
                    {/* Back Button */}
                    <Button variant="ghost" className="mb-6" asChild>
                        <Link href="/events">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Kembali ke Daftar Acara
                        </Link>
                    </Button>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <Card>
                                <CardContent className="p-6">
                                    {/* Header */}
                                    <div className="flex items-start justify-between gap-4 mb-6">
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <Badge variant="secondary">
                                                    <Globe className="h-3 w-3 mr-1" />
                                                    Publik
                                                </Badge>
                                                {isPast && (
                                                    <Badge variant="outline" className="text-muted-foreground">
                                                        Selesai
                                                    </Badge>
                                                )}
                                            </div>
                                            <h1 className="text-2xl font-bold">{event.title}</h1>
                                        </div>
                                        <Button variant="outline" size="icon">
                                            <Share2 className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    {/* Description */}
                                    {event.description && (
                                        <div className="prose prose-sm dark:prose-invert max-w-none">
                                            <div dangerouslySetInnerHTML={{ __html: event.description }} />
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-4">
                            {/* Event Details Card */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">Detail Acara</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <Calendar className="h-5 w-5 text-primary mt-0.5" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Tanggal</p>
                                            <p className="font-medium">
                                                {format(startDate, "EEEE, dd MMMM yyyy", { locale: idLocale })}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Clock className="h-5 w-5 text-primary mt-0.5" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Waktu</p>
                                            <p className="font-medium">
                                                {format(startDate, "HH:mm")} - {format(endDate, "HH:mm")} WIB
                                            </p>
                                        </div>
                                    </div>

                                    {event.location && (
                                        <div className="flex items-start gap-3">
                                            <MapPin className="h-5 w-5 text-primary mt-0.5" />
                                            <div>
                                                <p className="text-sm text-muted-foreground">Lokasi</p>
                                                <p className="font-medium">{event.location}</p>
                                            </div>
                                        </div>
                                    )}

                                    {event.max_attendees && (
                                        <div className="flex items-start gap-3">
                                            <Users className="h-5 w-5 text-primary mt-0.5" />
                                            <div>
                                                <p className="text-sm text-muted-foreground">Peserta</p>
                                                <p className="font-medium">
                                                    {event.attendees_count || 0} / {event.max_attendees} pendaftar
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex items-start gap-3">
                                        <Building2 className="h-5 w-5 text-primary mt-0.5" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Penyelenggara</p>
                                            <p className="font-medium">
                                                {event.organization_id.replace("org-", "").toUpperCase()}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Action Button */}
                            {!isPast && (
                                <Button className="w-full" size="lg">
                                    Daftar Hadir
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
