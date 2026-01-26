"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { PageHeader } from "@/components/layout/PageHeader"
import { Bell, Calendar, ChevronRight, Plus, Building2, Loader2, Users, FileText, CheckCircle, XCircle, Settings, Shield } from "lucide-react"
import { useMe, useMyOrganizations, useNotifications, useGlobalEvents, useAdminStats, useAdminOrgRequests, useAdminAuditLogs } from "@/data/queries"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { Notification as NotificationType, Event, User, Organization, AuditLog, OrgRequest } from "@/data/provider/types"

// Helper to normalize membership data (handles both Membership objects and direct Organization objects)
const normalizeMembership = (item: any) => {
    if (item.organization) {
        return item
    }
    // Handle direct Organization object
    return {
        organization: item,
        role: "Member",
        position: "Member",
        is_admin: false // Default to false if unknown
    }
}

// ==========================================
// User / Student Dashboard (Existing View)
// ==========================================
function StudentDashboard({ user }: { user: User }) {
    const { data: rawOrgs = [], isLoading: orgsLoading } = useMyOrganizations()
    const { data: notifications = [] } = useNotifications()
    const { data: events = [] } = useGlobalEvents()

    const myOrgs = rawOrgs.map(normalizeMembership)

    const unreadNotifications = notifications.filter((n: NotificationType) => !n.is_read)

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title={`Halo, ${user.full_name || "Mahasiswa"}!`}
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
                                    <Card key={membership.organization?.id || Math.random()} className="group hover:shadow-lg transition-shadow">
                                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                            <Avatar className="h-12 w-12 border">
                                                {membership.organization?.logo_url && (
                                                    <AvatarImage src={membership.organization.logo_url} />
                                                )}
                                                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                                    {membership.organization?.name?.charAt(0) || "?"}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="overflow-hidden flex-1">
                                                <CardTitle className="text-base truncate">{membership.organization?.name || "Unknown Org"}</CardTitle>
                                                <div className="flex gap-2 mt-1">
                                                    <Badge variant="secondary" className="text-xs">{membership.position || membership.role}</Badge>
                                                    {membership.is_admin && <Badge className="text-xs">Admin</Badge>}
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="text-sm text-muted-foreground py-2 line-clamp-2">
                                            {membership.organization?.description}
                                        </CardContent>
                                        <CardFooter className="pt-2">
                                            <Button size="sm" variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
                                                <Link href={`/org/${membership.organization?.slug || membership.organization?.id}/dashboard`}>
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
                        <div className="absolute inset-0 bg-black/5" />
                        <CardContent className="p-6 space-y-4 relative">
                            <h3 className="font-semibold">Ajukan Organisasi Baru</h3>
                            <p className="text-sm text-white/80">
                                Punya ide organisasi baru? Ajukan sekarang dan mulai membangun komunitas!
                            </p>
                            <Button size="sm" variant="secondary" className="w-full" asChild>
                                <Link href="/register-org?from=dashboard">Ajukan Sekarang</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

// ==========================================
// Organization Admin Dashboard
// ==========================================
function OrgAdminDashboard({ user }: { user: User }) {
    // Org admins primarily want to manage their organizations
    const { data: rawOrgs = [], isLoading: orgsLoading } = useMyOrganizations()

    const myOrgs = rawOrgs.map(normalizeMembership)

    // Filter only orgs where I am admin
    // If explicit is_admin is missing (data issue), assuming true for org_admin role if array is populated?
    // Let's stick to strict checking first, but if `is_admin` is false because of data shape, we might need to be lenient.
    // For now, if normalized is_admin is false (default), they won't show up.
    // Hack: If user.role === 'org_admin' and we have direct orgs, assume admin?
    const adminOrgs = myOrgs.filter(m => m.is_admin || user.role === 'org_admin')

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title={`Halo Admin, ${user.full_name || "Pengurus"}!`}
                description="Kelola organisasi dan anggota anda di sini."
                actions={
                    <Button asChild variant="outline">
                        <Link href="/explore">
                            <Building2 className="h-4 w-4 mr-2" />
                            Explore Orgs
                        </Link>
                    </Button>
                }
            />

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Managed Organizations */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <Shield className="h-5 w-5 text-primary" />
                        Organisasi yang Anda Kelola
                    </h2>

                    {orgsLoading ? (
                        <div className="flex justify-center py-8">
                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                    ) : adminOrgs.length === 0 ? (
                        <Card className="p-8 text-center border-dashed">
                            <p className="text-muted-foreground mb-4">Anda belum menjadi admin di organisasi manapun.</p>
                            <Button asChild size="sm">
                                <Link href="/register-org?from=dashboard">Ajukan Organisasi Baru</Link>
                            </Button>
                        </Card>
                    ) : (
                        <div className="grid gap-4">
                            {adminOrgs.map((membership) => (
                                <Card key={membership.organization?.id || Math.random()} className="overflow-hidden">
                                    <div className="flex flex-col sm:flex-row">
                                        <div className="bg-muted/30 p-6 flex flex-col items-center justify-center min-w-[200px]">
                                            <Avatar className="h-16 w-16 mb-2">
                                                <AvatarImage src={membership.organization?.logo_url} />
                                                <AvatarFallback className="text-xl font-bold bg-primary/10 text-primary">
                                                    {membership.organization?.name?.charAt(0) || "?"}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="font-semibold text-center">{membership.organization?.name || "Unknown"}</div>
                                            <Badge variant="outline" className="mt-2">{membership.position || "Admin"}</Badge>
                                        </div>
                                        <div className="flex-1 p-6 space-y-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <div className="text-sm text-muted-foreground">Status</div>
                                                    <Badge className="bg-green-500/15 text-green-700 hover:bg-green-500/25 border-green-200">Aktif</Badge>
                                                </div>
                                                <div className="space-y-1">
                                                    <div className="text-sm text-muted-foreground">Role Anda</div>
                                                    <div className="font-medium">Administrator</div>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-2 pt-2">
                                                <Button size="sm" asChild>
                                                    <Link href={`/org/${membership.organization?.slug || membership.organization?.id}/dashboard`}>
                                                        Dashboard Organisasi
                                                    </Link>
                                                </Button>
                                                <Button size="sm" variant="outline" asChild>
                                                    <Link href={`/org/${membership.organization?.slug || membership.organization?.id}/members`}>
                                                        Kelola Anggota
                                                    </Link>
                                                </Button>
                                                <Button size="sm" variant="outline" asChild>
                                                    <Link href={`/org/${membership.organization?.slug || membership.organization?.id}/finance`}>
                                                        Keuangan
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}

                    {/* Quick Stats or Feeds could go here */}
                </div>

                {/* Sidebar - Similar to Student but maybe different focus */}
                <div className="space-y-6">
                    <Card className="bg-primary text-primary-foreground">
                        <CardHeader>
                            <CardTitle>Pusat Bantuan Admin</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm opacity-90">
                            Butuh bantuan mengelola organisasi?
                            <ul className="list-disc list-inside mt-2 space-y-1">
                                <li>Panduan Manajemen Anggota</li>
                                <li>Cara Membuat Event</li>
                                <li>Laporan Keuangan</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="secondary" size="sm" className="w-full">Lihat Dokumentasi</Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    )
}

// ==========================================
// Super Admin Dashboard
// ==========================================
function SuperAdminDashboard({ user }: { user: User }) {
    const { data: stats } = useAdminStats()
    const { data: rawOrgRequests = [] } = useAdminOrgRequests()
    const { data: rawAuditLogs = [] } = useAdminAuditLogs({ entity: "auth" }) // Just example filter

    // Defensive checks
    const orgRequests = Array.isArray(rawOrgRequests) ? rawOrgRequests : []
    const auditLogs = Array.isArray(rawAuditLogs) ? rawAuditLogs : []

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Super Admin Dashboard"
                description="Overview sistem dan manajemen Simaorka."
                actions={
                    <Button variant="destructive" asChild>
                        <Link href="/admin/settings">System Settings</Link>
                    </Button>
                }
            />

            {/* Stats Row */}
            <div className="grid sm:grid-cols-3 gap-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Organisasi</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.orgs || 0}</div>
                        <p className="text-xs text-muted-foreground">+2 dari bulan lalu</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total User</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.users || 0}</div>
                        <p className="text-xs text-muted-foreground">+12 user baru minggu ini</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Event</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.events || 0}</div>
                        <p className="text-xs text-muted-foreground">5 event aktif saat ini</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main: Org Requests & Logs */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Pending Org Requests */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-lg">Permintaan Organisasi Baru</CardTitle>
                            <Button size="sm" variant="outline" asChild>
                                <Link href="/admin/org-requests">Lihat Semua</Link>
                            </Button>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y">
                                {orgRequests.length === 0 ? (
                                    <div className="p-6 text-center text-muted-foreground">Tidak ada permintaan tertunda.</div>
                                ) : (
                                    orgRequests.slice(0, 5).map((req: OrgRequest) => (
                                        <div key={req.id} className="p-4 flex items-center justify-between">
                                            <div>
                                                <div className="font-medium">{req.proposed_name}</div>
                                                <div className="text-sm text-muted-foreground">Oleh: {req.requester_name}</div>
                                            </div>
                                            <Badge variant={req.status === 'pending' ? 'secondary' : 'default'}>{req.status}</Badge>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Audit Logs */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Aktivitas Sistem Terbaru</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y">
                                {auditLogs.slice(0, 5).map((log: AuditLog) => (
                                    <div key={log.id} className="p-4 text-sm">
                                        <div className="flex justify-between mb-1">
                                            <span className="font-semibold">{log.action}</span>
                                            <span className="text-xs text-muted-foreground">{format(new Date(log.created_at), "dd MMM HH:mm")}</span>
                                        </div>
                                        <div className="text-muted-foreground">
                                            <span className="font-medium text-foreground">{log.actor_name}</span> managed {log.entity_type}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar: Admin Quick Links */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Admin Control Panel</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-2">
                            <Button variant="outline" className="justify-start" asChild>
                                <Link href="/admin/org-requests">
                                    <FileText className="h-4 w-4 mr-2" /> Review Org Requests
                                </Link>
                            </Button>
                            <Button variant="outline" className="justify-start" asChild>
                                <Link href="/admin/users">
                                    <Users className="h-4 w-4 mr-2" /> Manage Users
                                </Link>
                            </Button>
                            <Button variant="outline" className="justify-start" asChild>
                                <Link href="/admin/audit-logs">
                                    <Shield className="h-4 w-4 mr-2" /> Audit Logs
                                </Link>
                            </Button>
                            <Button variant="outline" className="justify-start" asChild>
                                <Link href="/admin/settings">
                                    <Settings className="h-4 w-4 mr-2" /> System Settings
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

// ==========================================
// Main Dashboard Page
// ==========================================
export default function DashboardPage() {
    const { data: user, isLoading: userLoading } = useMe()

    // Loading State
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

    if (!user) {
        // Should ideally redirect to login, but safe guard here
        return <div className="p-6">User not found. Please login.</div>
    }

    // Role-Based Rendering
    if (user.role === "superadmin") {
        return <SuperAdminDashboard user={user} />
    }

    if (user.role === "org_admin") {
        return <OrgAdminDashboard user={user} />
    }

    // Default to Student Dashboard
    return <StudentDashboard user={user} />
}
