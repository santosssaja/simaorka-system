"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { PageHeader } from "@/components/layout/PageHeader"
import { usePublicOrganizations, useGlobalEvents, useMe } from "@/data/queries"
import { Building2, Users, Calendar, TrendingUp } from "lucide-react"
import type { Organization } from "@/data/provider/types"

export default function AdminStatsPage() {
    const { data: organizations = [] } = usePublicOrganizations()
    const { data: events = [] } = useGlobalEvents()

    // Mock stats
    const stats = {
        totalOrgs: organizations.length,
        activeOrgs: organizations.filter((o: Organization) => o.status === "active").length,
        totalMembers: organizations.reduce((sum: number, o: Organization) => sum + (o.member_count || 0), 0),
        totalEvents: events.length,
        monthlyGrowth: 12, // Mock percentage
    }

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Statistik Platform"
                description="Ringkasan data dan pertumbuhan platform"
            />

            {/* Stats Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Organisasi</p>
                                <p className="text-3xl font-bold mt-1">{stats.totalOrgs}</p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Building2 className="h-6 w-6 text-primary" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Anggota</p>
                                <p className="text-3xl font-bold mt-1">{stats.totalMembers}</p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                                <Users className="h-6 w-6 text-green-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Acara</p>
                                <p className="text-3xl font-bold mt-1">{stats.totalEvents}</p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
                                <Calendar className="h-6 w-6 text-purple-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Pertumbuhan</p>
                                <p className="text-3xl font-bold mt-1 text-green-600">+{stats.monthlyGrowth}%</p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                                <TrendingUp className="h-6 w-6 text-green-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Placeholder */}
            <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Pertumbuhan Organisasi</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-64 bg-muted/50 rounded-lg flex items-center justify-center text-muted-foreground">
                            Chart placeholder - Organisasi per bulan
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Pertumbuhan Anggota</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-64 bg-muted/50 rounded-lg flex items-center justify-center text-muted-foreground">
                            Chart placeholder - Anggota per bulan
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Activity List */}
            <Card>
                <CardHeader>
                    <CardTitle>Aktivitas Terbaru</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[
                            { text: "Organisasi baru terdaftar: Komunitas Data Science", time: "2 menit lalu" },
                            { text: "Pengajuan organisasi baru: UKM Debat", time: "1 jam lalu" },
                            { text: "HIMTI menambahkan 5 anggota baru", time: "3 jam lalu" },
                            { text: "BEM membuat acara baru: Musyawarah Besar", time: "5 jam lalu" },
                        ].map((activity, i) => (
                            <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                                <div className="flex-1">
                                    <p className="text-sm">{activity.text}</p>
                                </div>
                                <p className="text-xs text-muted-foreground">{activity.time}</p>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
