"use client"

import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { Inbox, CheckCircle, XCircle, Clock, Eye, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"

// Mock org requests
const mockRequests = [
    {
        id: "req-1",
        org_name: "Komunitas Data Science",
        category: "komunitas",
        applicant_name: "John Doe",
        applicant_nim: "20210001",
        applicant_email: "john@univ.ac.id",
        description: "Komunitas untuk mahasiswa yang tertarik dengan data science dan machine learning.",
        status: "pending",
        created_at: new Date().toISOString(),
    },
    {
        id: "req-2",
        org_name: "UKM Debat Bahasa Inggris",
        category: "ukm",
        applicant_name: "Jane Smith",
        applicant_nim: "20200042",
        applicant_email: "jane@univ.ac.id",
        description: "Unit kegiatan mahasiswa untuk mengembangkan kemampuan debat dalam bahasa Inggris.",
        status: "pending",
        created_at: new Date(Date.now() - 86400000).toISOString(),
    },
]

export default function OrgRequestsPage() {
    const pendingRequests = mockRequests.filter(r => r.status === "pending")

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

            {/* Requests List */}
            {mockRequests.length === 0 ? (
                <Card className="p-12 text-center">
                    <Inbox className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Tidak Ada Pengajuan</h3>
                    <p className="text-muted-foreground">
                        Belum ada pengajuan organisasi baru yang perlu ditinjau.
                    </p>
                </Card>
            ) : (
                <div className="space-y-4">
                    {mockRequests.map(request => (
                        <Card key={request.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-5">
                                <div className="flex items-start gap-4">
                                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <Clock className="h-6 w-6 text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-semibold">{request.org_name}</h3>
                                            <Badge variant="secondary">{request.category}</Badge>
                                            <Badge variant="outline" className="text-yellow-600 border-yellow-200">
                                                Menunggu
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                            {request.description}
                                        </p>
                                        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                                            <span>Oleh: {request.applicant_name} ({request.applicant_nim})</span>
                                            <span>Email: {request.applicant_email}</span>
                                            <span>
                                                Diajukan: {format(new Date(request.created_at), "dd MMM yyyy, HH:mm", { locale: idLocale })}
                                            </span>
                                        </div>
                                    </div>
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
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
