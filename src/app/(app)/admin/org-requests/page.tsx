"use client"

import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { useAdminOrgRequests } from "@/data/queries"
import type { OrgRequest } from "@/data/provider/types"
import { Inbox, CheckCircle, XCircle, Clock, Eye, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"

export default function OrgRequestsPage() {
    const { data: requests = [], isLoading } = useAdminOrgRequests()
    const pendingRequests = requests.filter((r) => r.status === "pending")

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Pengajuan Organisasi"
                description="Tinjau pengajuan organisasi baru dari mahasiswa"
            />

            {/* Stats */}
            <div className="flex gap-4">
                <Badge variant="secondary" className="px-3 py-1">
                    Menunggu: {pendingRequests.length}
                </Badge>
            </div>

            {/* Loading State */}
            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : requests.length === 0 ? (
                <Card className="p-12 text-center">
                    <Inbox className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Tidak Ada Pengajuan</h3>
                    <p className="text-muted-foreground">
                        Belum ada pengajuan organisasi baru yang perlu ditinjau.
                    </p>
                </Card>
            ) : (
                <div className="space-y-4">
                    {requests.map((request: OrgRequest) => (
                        <Card key={request.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-5">
                                <div className="flex items-start gap-4">
                                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <Clock className="h-6 w-6 text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-semibold">{request.name}</h3>
                                            <Badge
                                                variant="outline"
                                                className={
                                                    request.status === "pending"
                                                        ? "text-yellow-600 border-yellow-200"
                                                        : request.status === "approved"
                                                            ? "text-green-600 border-green-200"
                                                            : "text-red-600 border-red-200"
                                                }
                                            >
                                                {request.status === "pending" ? "Menunggu" :
                                                    request.status === "approved" ? "Disetujui" : "Ditolak"}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                            {request.description}
                                        </p>
                                        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                                            {request.requester && (
                                                <span>Oleh: {request.requester.full_name}</span>
                                            )}
                                            <span>
                                                Diajukan: {format(new Date(request.created_at), "dd MMM yyyy, HH:mm", { locale: idLocale })}
                                            </span>
                                        </div>
                                    </div>
                                    {request.status === "pending" && (
                                        <div className="flex gap-2 flex-shrink-0">
                                            <Button variant="outline" size="sm">
                                                <Eye className="h-4 w-4 mr-1" />
                                                Detail
                                            </Button>
                                            <Button variant="default" size="sm" className="bg-green-600 hover:bg-green-700">
                                                <CheckCircle className="h-4 w-4 mr-1" />
                                                Setujui
                                            </Button>
                                            <Button variant="destructive" size="sm">
                                                <XCircle className="h-4 w-4 mr-1" />
                                                Tolak
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
