"use client"

import { use, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Input } from "@/components/shared/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { PageHeader } from "@/components/layout/PageHeader"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { useApplications } from "@/data/queries"
import { dataProvider } from "@/data/provider"
import {
    Users, Search, Loader2, CheckCircle2, XCircle, Clock,
    UserPlus, FileText, Calendar, Mail
} from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { OrgApplication } from "@/data/provider/types"

export default function ApplicationsPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const [activeTab, setActiveTab] = useState<"pending" | "accepted" | "rejected">("pending")
    const [searchQuery, setSearchQuery] = useState("")
    const [processingId, setProcessingId] = useState<string | null>(null)

    const { data: applications = [], isLoading, refetch } = useApplications(orgId, activeTab)

    const filteredApplications = applications.filter((app: OrgApplication) =>
        app.user?.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.user?.email?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const handleAccept = async (applicationId: string) => {
        setProcessingId(applicationId)
        try {
            await dataProvider.applications.accept(orgId, applicationId)
            refetch()
        } catch (error) {
            console.error("Failed to accept:", error)
            alert("Gagal menerima pendaftar")
        } finally {
            setProcessingId(null)
        }
    }

    const handleReject = async (applicationId: string) => {
        setProcessingId(applicationId)
        try {
            await dataProvider.applications.reject(orgId, applicationId)
            refetch()
        } catch (error) {
            console.error("Failed to reject:", error)
            alert("Gagal menolak pendaftar")
        } finally {
            setProcessingId(null)
        }
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "pending":
                return <Badge variant="outline" className="text-yellow-600 border-yellow-600"><Clock className="h-3 w-3 mr-1" />Menunggu</Badge>
            case "accepted":
                return <Badge variant="default" className="bg-green-600"><CheckCircle2 className="h-3 w-3 mr-1" />Diterima</Badge>
            case "rejected":
                return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Ditolak</Badge>
            default:
                return null
        }
    }

    const stats = {
        pending: applications.filter((a: OrgApplication) => a.status === "pending").length,
        accepted: applications.filter((a: OrgApplication) => a.status === "accepted").length,
        rejected: applications.filter((a: OrgApplication) => a.status === "rejected").length,
    }

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Pendaftar"
                description="Kelola pendaftaran anggota baru organisasi"
            />

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="cursor-pointer" onClick={() => setActiveTab("pending")}>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-yellow-100 dark:bg-yellow-900/30">
                            <Clock className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{stats.pending}</p>
                            <p className="text-sm text-muted-foreground">Menunggu</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer" onClick={() => setActiveTab("accepted")}>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{stats.accepted}</p>
                            <p className="text-sm text-muted-foreground">Diterima</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer" onClick={() => setActiveTab("rejected")}>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-red-100 dark:bg-red-900/30">
                            <XCircle className="h-5 w-5 text-red-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{stats.rejected}</p>
                            <p className="text-sm text-muted-foreground">Ditolak</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Search & Tabs */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Cari pendaftar..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
                <TabsList>
                    <TabsTrigger value="pending" className="gap-2">
                        <Clock className="h-4 w-4" />
                        Menunggu
                    </TabsTrigger>
                    <TabsTrigger value="accepted" className="gap-2">
                        <CheckCircle2 className="h-4 w-4" />
                        Diterima
                    </TabsTrigger>
                    <TabsTrigger value="rejected" className="gap-2">
                        <XCircle className="h-4 w-4" />
                        Ditolak
                    </TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab} className="mt-6">
                    {isLoading ? (
                        <div className="flex justify-center py-12">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : filteredApplications.length === 0 ? (
                        <Card className="p-12 text-center">
                            <UserPlus className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">Tidak Ada Pendaftar</h3>
                            <p className="text-muted-foreground">
                                {activeTab === "pending"
                                    ? "Belum ada pendaftar yang menunggu persetujuan."
                                    : activeTab === "accepted"
                                        ? "Belum ada pendaftar yang diterima."
                                        : "Belum ada pendaftar yang ditolak."}
                            </p>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {filteredApplications.map((app: OrgApplication) => (
                                <Card key={app.id} className="overflow-hidden">
                                    <CardContent className="p-5">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex items-start gap-4">
                                                <Avatar className="h-12 w-12">
                                                    <AvatarImage src={app.user?.avatar_url} />
                                                    <AvatarFallback>
                                                        {app.user?.full_name?.charAt(0) || "U"}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <h3 className="font-semibold">
                                                        {app.user?.full_name || "Unknown User"}
                                                    </h3>
                                                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                                                        <Mail className="h-3 w-3" />
                                                        {app.user?.email}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {format(new Date(app.created_at), "dd MMM yyyy, HH:mm", { locale: idLocale })}
                                                    </p>
                                                    {app.note && (
                                                        <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                                                            <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                                                                <FileText className="h-3 w-3" />
                                                                Catatan:
                                                            </p>
                                                            <p className="text-sm">{app.note}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                {getStatusBadge(app.status)}
                                                {activeTab === "pending" && (
                                                    <div className="flex gap-2 mt-2">
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => handleReject(app.id)}
                                                            disabled={processingId === app.id}
                                                        >
                                                            {processingId === app.id ? (
                                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                            ) : (
                                                                <>
                                                                    <XCircle className="h-4 w-4 mr-1" />
                                                                    Tolak
                                                                </>
                                                            )}
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            onClick={() => handleAccept(app.id)}
                                                            disabled={processingId === app.id}
                                                        >
                                                            {processingId === app.id ? (
                                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                            ) : (
                                                                <>
                                                                    <CheckCircle2 className="h-4 w-4 mr-1" />
                                                                    Terima
                                                                </>
                                                            )}
                                                        </Button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    )
}
