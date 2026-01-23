"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { PageHeader } from "@/components/layout/PageHeader"
import { Bell, Calendar, ChevronRight, Plus, Building2, Loader2 } from "lucide-react"
import { useMe, useMyOrganizations, useNotifications, useGlobalEvents } from "@/data/queries"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { Notification as NotificationType, Event } from "@/data/provider/types"

export default function DashboardPage() {
    const { data: user, isLoading: userLoading } = useMe()
    const { data: myOrgs = [], isLoading: orgsLoading } = useMyOrganizations()
    const { data: notifications = [] } = useNotifications()
    const { data: events = [] } = useGlobalEvents()

    const unreadNotifications = notifications.filter((n: NotificationType) => !n.is_read)

    if (userLoading) {
        return (
            <div className="p-6 space-y-6">
                <div className="h-8 w-64 bg-muted rounded animate-pulse" />
                <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="h-48 bg-muted rounded-2xl animate-pulse" />
                        <div className="h-48 bg-muted rounded-2xl animate-pulse" />
                    </div>
                    <div className="h-64 bg-muted rounded-2xl animate-pulse" />
                </div>
            </div>
        )
    }

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title={`Halo, ${user?.full_name || "Mahasiswa"}!`}
                description="Selamat datang kembali. Ini adalah ringkasan aktivitasmu."
                actions={
                    <Button asChild>
                        <Link href="/explore">
                            <Plus className="h-4 w-4 mr-2" />
                            Temukan Organisasi
                        </Link>
                    </Button>
                }
            />

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Column */}
                <div className="lg:col-span-2 space-y-6">
                    {/* My Organizations */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">Organisasi Saya</h2>
                            <Link href="/explore" className="text-sm text-primary hover:underline">
                                Lihat Semua
                            </Link>
                        </div>
                        {orgsLoading ? (
                            <div className="flex justify-center py-8">
                                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                            </div>
                        ) : myOrgs.length === 0 ? (
                            <Card className="p-8 text-center">
                                <Building2 className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                                <p className="text-muted-foreground mb-4">Kamu belum bergabung dengan organisasi manapun.</p>
                                <Button asChild>
                                    <Link href="/explore">Temukan Organisasi</Link>
                                </Button>
                            </Card>
                        ) : (
                            <div className="grid sm:grid-cols-2 gap-4">
                                {myOrgs.map((membership) => (
                                    <Card key={membership.organization.id} className="group hover:shadow-lg transition-shadow">
                                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                            <Avatar className="h-12 w-12 border">
                                                {membership.organization.logo_url && (
                                                    <AvatarImage src={membership.organization.logo_url} />
                                                )}
                                                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                                    {membership.organization.name.charAt(0)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="overflow-hidden flex-1">
                                                <CardTitle className="text-base truncate">{membership.organization.name}</CardTitle>
                                                <div className="flex gap-2 mt-1">
                                                    <Badge variant="secondary" className="text-xs">{membership.position || membership.role}</Badge>
                                                    {membership.is_admin && <Badge className="text-xs">Admin</Badge>}
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="text-sm text-muted-foreground py-2 line-clamp-2">
                                            {membership.organization.description}
                                        </CardContent>
                                        <CardFooter className="pt-2">
                                            <Button size="sm" variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
                                                <Link href={`/org/${membership.organization.slug}/dashboard`}>
                                                    Masuk Dashboard
                                                    <ChevronRight className="h-4 w-4 ml-auto" />
                                                </Link>
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Upcoming Events */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">Acara Terdekat</h2>
                            <Link href="/events" className="text-sm text-primary hover:underline">
                                Lihat Kalender
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {events.slice(0, 3).map((event: Event) => (
                                <Card key={event.id} className="flex overflow-hidden hover:shadow-md transition-shadow">
                                    <div className="w-20 bg-primary/10 flex flex-col items-center justify-center p-3 text-primary text-center flex-shrink-0">
                                        <span className="text-2xl font-bold">
                                            {format(new Date(event.start_at), "dd")}
                                        </span>
                                        <span className="text-xs uppercase">
                                            {format(new Date(event.start_at), "MMM", { locale: idLocale })}
                                        </span>
                                    </div>
                                    <div className="flex-1 p-4 flex flex-col justify-center min-w-0">
                                        <h3 className="font-medium truncate">{event.title}</h3>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                            <Calendar className="h-4 w-4 flex-shrink-0" />
                                            <span>{format(new Date(event.start_at), "HH:mm")}</span>
                                            {event.location && (
                                                <>
                                                    <span>•</span>
                                                    <span className="truncate">{event.location}</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    <div className="p-4 flex items-center flex-shrink-0">
                                        <Button size="sm" variant="ghost" asChild>
                                            <Link href={`/events/${event.id}`}>Detail</Link>
                                        </Button>
                                    </div>
                                </Card>
                            ))}
                            {events.length === 0 && (
                                <Card className="p-6 text-center text-muted-foreground">
                                    <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                    <p>Belum ada acara mendatang.</p>
                                </Card>
                            )}
                        </div>
                    </section>
                </div>

                {/* Sidebar Column */}
                <div className="space-y-6">
                    {/* Notifications */}
                    <Card>
                        <CardHeader className="pb-3 border-b">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-base flex items-center gap-2">
                                    <Bell className="h-4 w-4" />
                                    Notifikasi
                                </CardTitle>
                                {unreadNotifications.length > 0 && (
                                    <Badge variant="destructive" className="rounded-full h-5 w-5 p-0 flex items-center justify-center text-xs">
                                        {unreadNotifications.length}
                                    </Badge>
                                )}
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y max-h-[300px] overflow-y-auto">
                                {notifications.slice(0, 5).map((notif: NotificationType) => (
                                    <Link
                                        key={notif.id}
                                        href={notif.link || "#"}
                                        className="block p-4 hover:bg-muted/50 transition-colors"
                                    >
                                        <p className="text-sm font-medium leading-none mb-1">{notif.title}</p>
                                        <p className="text-xs text-muted-foreground line-clamp-2">{notif.message}</p>
                                        <p className="text-[10px] text-muted-foreground mt-2">
                                            {format(new Date(notif.created_at), "dd MMM HH:mm", { locale: idLocale })}
                                        </p>
                                    </Link>
                                ))}
                                {notifications.length === 0 && (
                                    <div className="p-6 text-center text-xs text-muted-foreground">
                                        Tidak ada notifikasi baru.
                                    </div>
                                )}
                            </div>
                        </CardContent>
                        <CardFooter className="p-2 border-t bg-muted/20">
                            <Button variant="ghost" size="sm" className="w-full text-xs h-8" asChild>
                                <Link href="/notifications">Lihat Semua</Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* CTA Card */}
                    <Card className="bg-gradient-to-br from-primary to-purple-600 text-white border-none overflow-hidden relative">
                        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
                        <CardContent className="p-6 space-y-4 relative">
                            <h3 className="font-semibold">Ajukan Organisasi Baru</h3>
                            <p className="text-sm text-white/80">
                                Punya ide organisasi baru? Ajukan sekarang dan mulai membangun komunitas!
                            </p>
                            <Button size="sm" variant="secondary" className="w-full" asChild>
                                <Link href="/register-org">Ajukan Sekarang</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
