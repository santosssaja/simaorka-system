import { Backend } from "@/backend"
import { notFound, redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Calendar, Megaphone, Bell, MessageSquare, Plus, FileText, CheckCircle } from "lucide-react"
import Link from "next/link"

export const dynamic = "force-dynamic"

export default async function OrgDashboardPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const user = await Backend.auth.getUser()
    if (!user) redirect("/auth/login")

    const organization = await Backend.organizations.getBySlug(slug)
    if (!organization) notFound()

    // Fetch dashboard data
    const announcements = await Backend.announcements.list(organization.id)
    const events = await Backend.events.list(organization.id)
    // Discussions, Threads - Mocking for now or using repo
    const threads = await Backend.discussions.listThreads(organization.id)

    // Check user role in this org
    const members = await Backend.organizations.getMembers(organization.id)
    const memberRecord = members.find(m => m.user_id === user.id)
    const userRole = memberRecord ? memberRecord.roles[0] : "Anggota"

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-6">
                <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16 border">
                        <AvatarImage src={organization.logo_url} />
                        <AvatarFallback>{organization.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className="text-2xl font-bold">{organization.name}</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{userRole}</Badge>
                            {/* Web3 Status Mock */}
                            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                                <CheckCircle className="w-3 h-3 mr-1" /> Terverifikasi On-Chain
                            </Badge>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button asChild>
                        <Link href={`/org/${slug}/discussions`}>
                            <Plus className="w-4 h-4 mr-2" /> Diskusi Baru
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid md:grid-cols-3 gap-6">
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
                                <Link href={`/org/${slug}/announcements`} className="text-xs text-primary hover:underline block mt-2">Lihat Semua</Link>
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
                                    {new Date(events[0].start_at).toLocaleDateString()}
                                </p>
                                <Link href={`/org/${slug}/events`} className="text-xs text-primary hover:underline block mt-2">Lihat Kalender</Link>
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
                        <Link href={`/org/${slug}/discussions`} className="text-xs text-primary hover:underline block mt-2">Gabung Diskusi</Link>
                    </CardContent>
                </Card>
            </div>

            {/* Activity Feed */}
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-lg font-semibold">Aktivitas Terbaru</h2>
                    {/* Mock Feed Stream */}
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <Card key={i} className="p-4">
                                <div className="flex gap-4">
                                    <Avatar className="h-10 w-10">
                                        <AvatarFallback>U{i}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium">
                                            <span className="font-bold">User {i}</span> membuat postingan baru di diskusi.
                                        </p>
                                        <p className="text-xs text-muted-foreground">2 jam yang lalu</p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-lg font-semibold">Tautan Cepat</h2>
                    <div className="grid gap-2">
                        <Button variant="outline" className="justify-start" asChild>
                            <Link href={`/org/${slug}/finance`}>
                                <FileText className="w-4 h-4 mr-2" /> Laporan Keuangan
                            </Link>
                        </Button>
                        <Button variant="outline" className="justify-start" asChild>
                            <Link href={`/org/${slug}/documents`}>
                                <FileText className="w-4 h-4 mr-2" /> Dokumen Organisasi
                            </Link>
                        </Button>
                        {/* Admin Only */}
                        {(userRole === 'admin' || userRole === 'ketua') && (
                            <Button variant="destructive" className="justify-start" asChild>
                                <Link href={`/org/${slug}/settings`}>
                                    <Plus className="w-4 h-4 mr-2" /> Pengaturan Org
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
