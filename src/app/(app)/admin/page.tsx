"use client"

import { useEffect, useState } from "react"
import { dataProvider } from "@/data/provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { PageHeader } from "@/components/layout/PageHeader"
import { Building2, Users, Calendar, FileText, Activity, Shield } from "lucide-react"
import Link from "next/link"
import { Skeleton } from "@/components/shared/ui/skeleton"

interface AdminStats {
    orgs: number
    users: number
    events: number
    pending_requests?: number
}

export default function AdminOverviewPage() {
    const [stats, setStats] = useState<AdminStats | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await dataProvider.admin.getStats()
                setStats(data)
            } catch (error) {
                console.error("Failed to fetch admin stats:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchStats()
    }, [])

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Admin Overview"
                description="Ringkasan aktivitas dan status sistem Simaorka."
            />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Organisasi</CardTitle>
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <Skeleton className="h-8 w-20" />
                        ) : (
                            <div className="text-2xl font-bold">{stats?.orgs || 0}</div>
                        )}
                        <p className="text-xs text-muted-foreground pt-1">Terdaftar dalam sistem</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Pengguna</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <Skeleton className="h-8 w-20" />
                        ) : (
                            <div className="text-2xl font-bold">{stats?.users || 0}</div>
                        )}
                        <p className="text-xs text-muted-foreground pt-1">Mahasiswa aktif</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Acara Aktif</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <Skeleton className="h-8 w-20" />
                        ) : (
                            <div className="text-2xl font-bold">{stats?.events || 0}</div>
                        )}
                        <p className="text-xs text-muted-foreground pt-1">Event mendatang</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pengajuan Baru</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <Skeleton className="h-8 w-20" />
                        ) : (
                            <div className="text-2xl font-bold">{stats?.pending_requests || 0}</div>
                        )}
                        <p className="text-xs text-muted-foreground pt-1">Menunggu review</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle>Aksi Cepat</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 items-start" asChild>
                            <Link href="/admin/org-requests" className="w-full">
                                <div className="flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-primary" />
                                    <span className="font-semibold">Review Pengajuan</span>
                                </div>
                                <span className="text-xs text-muted-foreground text-left">
                                    Tinjau permohonan pembentukan organisasi baru
                                </span>
                            </Link>
                        </Button>
                        <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 items-start" asChild>
                            <Link href="/admin/users" className="w-full">
                                <div className="flex items-center gap-2">
                                    <Users className="h-5 w-5 text-blue-600" />
                                    <span className="font-semibold">Kelola Pengguna</span>
                                </div>
                                <span className="text-xs text-muted-foreground text-left">
                                    Lihat dan kelola data mahasiswa
                                </span>
                            </Link>
                        </Button>
                        <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 items-start" asChild>
                            <Link href="/admin/audit-logs" className="w-full">
                                <div className="flex items-center gap-2">
                                    <Activity className="h-5 w-5 text-orange-600" />
                                    <span className="font-semibold">Audit Logs</span>
                                </div>
                                <span className="text-xs text-muted-foreground text-left">
                                    Pantau aktivitas sistem
                                </span>
                            </Link>
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Status Sistem</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Versi Sistem</span>
                            <span className="font-mono text-sm">v1.0.0</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Status API</span>
                            <span className="flex items-center gap-2 text-sm text-green-600">
                                <div className="h-2 w-2 rounded-full bg-green-600 animate-pulse" />
                                Online
                            </span>
                        </div>
                        <div className="pt-4 border-t">
                            <Button variant="secondary" className="w-full" size="sm" asChild>
                                <Link href="/admin/settings">
                                    <Shield className="h-4 w-4 mr-2" />
                                    System Settings
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
