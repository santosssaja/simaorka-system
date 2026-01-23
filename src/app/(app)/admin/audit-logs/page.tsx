"use client"

import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { Input } from "@/components/shared/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/ui/select"
import { useAdminAuditLogs } from "@/data/queries"
import type { AuditLog } from "@/data/provider/types"
import { ScrollText, Search, Filter, Download, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"

const actionLabels: Record<string, { label: string; color: string }> = {
    "org.create": { label: "Buat Organisasi", color: "bg-green-100 text-green-800" },
    "user.login": { label: "Login", color: "bg-blue-100 text-blue-800" },
    "member.join": { label: "Gabung Organisasi", color: "bg-purple-100 text-purple-800" },
    "announcement.create": { label: "Buat Pengumuman", color: "bg-yellow-100 text-yellow-800" },
    "event.create": { label: "Buat Event", color: "bg-cyan-100 text-cyan-800" },
    "news.create": { label: "Buat Berita", color: "bg-orange-100 text-orange-800" },
}

export default function AuditLogsPage() {
    const { data: logs = [], isLoading } = useAdminAuditLogs()

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Audit Log"
                description="Riwayat aktivitas sistem"
                actions={
                    <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                    </Button>
                }
            />

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Cari log..." className="pl-10" />
                </div>
                <Select defaultValue="all">
                    <SelectTrigger className="w-48">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Filter aksi" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Semua Aksi</SelectItem>
                        <SelectItem value="org">Organisasi</SelectItem>
                        <SelectItem value="user">User</SelectItem>
                        <SelectItem value="member">Keanggotaan</SelectItem>
                        <SelectItem value="content">Konten</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Loading State */}
            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : logs.length === 0 ? (
                <Card className="p-12 text-center">
                    <ScrollText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Tidak Ada Log</h3>
                    <p className="text-muted-foreground">
                        Belum ada aktivitas yang tercatat.
                    </p>
                </Card>
            ) : (
                <Card>
                    <CardContent className="p-0">
                        <div className="divide-y">
                            {logs.map((log: AuditLog) => {
                                const actionInfo = actionLabels[log.action] || { label: log.action, color: "bg-gray-100 text-gray-800" }
                                return (
                                    <div key={log.id} className="p-4 hover:bg-muted/50 transition-colors">
                                        <div className="flex items-start gap-4">
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Badge className={actionInfo.color}>
                                                        {actionInfo.label}
                                                    </Badge>
                                                    <span className="text-xs text-muted-foreground">
                                                        {format(new Date(log.created_at), "dd MMM yyyy, HH:mm:ss", { locale: idLocale })}
                                                    </span>
                                                </div>
                                                <p className="text-sm">{typeof log.details === 'string' ? log.details : JSON.stringify(log.details)}</p>
                                                <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                                                    {log.actor_name && (
                                                        <span>Oleh: {log.actor_name}</span>
                                                    )}
                                                    <span>Entity: {log.entity_type}/{log.entity_id}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
