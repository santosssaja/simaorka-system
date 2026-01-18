"use client"

import { use } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { PageHeader } from "@/components/layout/PageHeader"
import { useOrgDashboard, useAnnouncements, useEvents, useDiscussionThreads } from "@/data/queries"
import {
    Calendar, Megaphone, MessageSquare, Plus, FileText,
    CheckCircle, Users, ChevronRight, Loader2
} from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"

export default function OrgDashboardPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: dashboard, isLoading } = useOrgDashboard(orgId)
    const { data: announcements = [] } = useAnnouncements(orgId)
    const { data: events = [] } = useEvents(orgId)
    const { data: threads = [] } = useDiscussionThreads(orgId)

    if (isLoading) {
        return (
            <div className="p-6 flex items-center justify-center min-h-[50vh]">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        )
    }

    // Use orgId for display since OrgDashboard doesn't include organization details
    const memberCount = dashboard?.member_count || 0
    const unreadAnnouncements = dashboard?.unread_announcements || 0

    return (
        <div className="p-4 lg:p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-6">
                <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16 border-2">
                        <AvatarFallback className="text-xl font-bold bg-primary/10 text-primary">
                            {orgId.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className="text-2xl font-bold capitalize">{orgId.replace(/-/g, " ")}</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">Anggota</Badge>
                            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Aktif
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                                <Users className="w-3 h-3 mr-1" />
                                {memberCount} anggota
                            </Badge>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button asChild>
                        <Link href={`/org/${orgId}/discussions`}>
                            <Plus className="w-4 h-4 mr-2" />
                            Diskusi Baru
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid md:grid-cols-3 gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pengumuman Terbaru</CardTitle>
                        <Megaphone className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {announcements.length > 0 ? (
                            <div className="space-y-2">
                                <p className="font-semibold truncate">{announcements[0].title}</p>
                                <p className="text-xs text-muted-foreground line-clamp-2">{announcements[0].content}</p>
                                <Link href={`/org/${orgId}/announcements`} className="text-xs text-primary hover:underline block mt-2">
                                    Lihat Semua
                                </Link>
                            </div>
                        ) : (
                            <p className="text-xs text-muted-foreground">Belum ada pengumuman.</p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Agenda Berikutnya</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {events.length > 0 ? (
                            <div className="space-y-2">
                                <p className="font-semibold truncate">{events[0].title}</p>
                                <p className="text-xs text-muted-foreground">
                                    {format(new Date(events[0].start_at), "dd MMM yyyy, HH:mm", { locale: idLocale })}
                                </p>
                                <Link href={`/org/${orgId}/events`} className="text-xs text-primary hover:underline block mt-2">
                                    Lihat Kalender
                                </Link>
                            </div>
                        ) : (
                            <p className="text-xs text-muted-foreground">Tidak ada jadwal.</p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Diskusi Aktif</CardTitle>
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{threads.length}</div>
                        <p className="text-xs text-muted-foreground">Topik diskusi terbuka</p>
                        <Link href={`/org/${orgId}/discussions`} className="text-xs text-primary hover:underline block mt-2">
                            Gabung Diskusi
                        </Link>
                    </CardContent>
                </Card>
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Activity Feed */}
                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-lg font-semibold">Aktivitas Terbaru</h2>
                    <div className="space-y-3">
                        {[
                            { icon: Megaphone, text: "Pengumuman baru: Rapat Anggota Bulanan", time: "2 jam lalu" },
                            { icon: Calendar, text: "Event baru ditambahkan: Workshop Web Development", time: "5 jam lalu" },
                            { icon: MessageSquare, text: "Diskusi baru dibuat: Ide untuk Techfest 2026", time: "1 hari lalu" },
                        ].map((activity, i) => (
                            <Card key={i} className="p-4">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <activity.icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm">{activity.text}</p>
                                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold">Tautan Cepat</h2>
                    <div className="space-y-2">
                        {[
                            { href: `/org/${orgId}/finance`, icon: FileText, label: "Laporan Keuangan" },
                            { href: `/org/${orgId}/documents`, icon: FileText, label: "Dokumen Organisasi" },
                            { href: `/org/${orgId}/members`, icon: Users, label: "Daftar Anggota" },
                            { href: `/org/${orgId}/votes`, icon: CheckCircle, label: "Voting & Pemilu" },
                        ].map(link => (
                            <Button key={link.href} variant="outline" className="w-full justify-between" asChild>
                                <Link href={link.href}>
                                    <span className="flex items-center">
                                        <link.icon className="w-4 h-4 mr-2" />
                                        {link.label}
                                    </span>
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
