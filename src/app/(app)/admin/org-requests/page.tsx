"use client"

import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { useEffect, useState } from "react"
import { dataProvider } from "@/data/provider"
import type { OrgRequest } from "@/data/provider/types"
import { Inbox, CheckCircle, XCircle, Clock, Eye, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/shared/ui/dialog"
import { Separator } from "@/components/shared/ui/separator"
import { ScrollArea } from "@/components/shared/ui/scroll-area"
import { Textarea } from "@/components/shared/ui/textarea"
import { Label } from "@/components/shared/ui/label"
import { AlertTriangle } from "lucide-react"

export default function OrgRequestsPage() {
    const [requests, setRequests] = useState<OrgRequest[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedRequest, setSelectedRequest] = useState<OrgRequest | null>(null)
    const [actionDialog, setActionDialog] = useState<{ type: 'approve' | 'reject', request: OrgRequest } | null>(null)
    const [rejectReason, setRejectReason] = useState("")
    const [actionLoading, setActionLoading] = useState(false)

    const fetchRequests = async () => {
        setLoading(true)
        try {
            const data = await dataProvider.admin.listOrgRequests({
                page_size: 100,
                status: "submitted",
            })
            setRequests(data)
        } catch (error) {
            console.error("Failed to fetch requests:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchRequests()
    }, [])

    const openApprove = (request: OrgRequest) => {
        setActionDialog({ type: 'approve', request })
    }

    const openReject = (request: OrgRequest) => {
        setRejectReason("")
        setActionDialog({ type: 'reject', request })
    }

    const executeApprove = async () => {
        if (!actionDialog?.request) return
        setActionLoading(true)
        try {
            await dataProvider.admin.approveOrgRequest(actionDialog.request.id)
            setActionDialog(null)
            fetchRequests()
        } catch (error) {
            alert("Gagal menyetujui.")
        } finally {
            setActionLoading(false)
        }
    }

    const executeReject = async () => {
        if (!actionDialog?.request) return
        if (!rejectReason.trim()) {
            alert("Mohon isi alasan penolakan")
            return
        }
        setActionLoading(true)
        try {
            await dataProvider.admin.rejectOrgRequest(actionDialog.request.id, rejectReason)
            setActionDialog(null)
            fetchRequests()
        } catch (error) {
            alert("Gagal menolak.")
        } finally {
            setActionLoading(false)
        }
    }

    const pendingRequests = requests.filter((r) => r.status === "pending" || r.status === "submitted")

    return (
        <div className="p-4 lg:p-6 space-y-6">
            {/* Action Confirmation Dialog */}
            <Dialog open={!!actionDialog} onOpenChange={(open) => !open && setActionDialog(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            {actionDialog?.type === 'reject' ? (
                                <>
                                    <AlertTriangle className="h-5 w-5 text-red-600" />
                                    Tolak Pengajuan
                                </>
                            ) : (
                                <>
                                    <CheckCircle className="h-5 w-5 text-green-600" />
                                    Setujui Pengajuan
                                </>
                            )}
                        </DialogTitle>
                        <DialogDescription>
                            {actionDialog?.type === 'reject'
                                ? `Apakah Anda yakin ingin menolak pengajuan "${actionDialog?.request.proposed_name}"?`
                                : `Apakah Anda yakin ingin menyetujui pengajuan "${actionDialog?.request.proposed_name}"?`}
                        </DialogDescription>
                    </DialogHeader>

                    {actionDialog?.type === 'reject' && (
                        <div className="space-y-2 py-4">
                            <Label htmlFor="reason">Alasan Penolakan</Label>
                            <Textarea
                                id="reason"
                                placeholder="Contoh: Dokumen tidak lengkap, nama mengandung unsur SARA..."
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value)}
                            />
                        </div>
                    )}

                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setActionDialog(null)} disabled={actionLoading}>
                            Batal
                        </Button>
                        <Button
                            variant={actionDialog?.type === 'reject' ? "destructive" : "default"}
                            className={actionDialog?.type === 'approve' ? "bg-green-600 hover:bg-green-700" : ""}
                            onClick={actionDialog?.type === 'reject' ? executeReject : executeApprove}
                            disabled={actionLoading}
                        >
                            {actionLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                            {actionDialog?.type === 'reject' ? "Tolak Pengajuan" : "Setujui Pengajuan"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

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
            {loading ? (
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
                                            <h3 className="font-semibold">{request.proposed_name}</h3>
                                            <Badge
                                                variant="outline"
                                                className={
                                                    request.status === "pending" || request.status === "submitted"
                                                        ? "text-yellow-600 border-yellow-200"
                                                        : request.status === "approved"
                                                            ? "text-green-600 border-green-200"
                                                            : "text-red-600 border-red-200"
                                                }
                                            >
                                                {request.status === "pending" || request.status === "submitted" ? "Menunggu" :
                                                    request.status === "approved" ? "Disetujui" : "Ditolak"}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                            {request.proposed_description}
                                        </p>
                                        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                                            {request.requester_name && (
                                                <span>Oleh: {request.requester_name}</span>
                                            )}
                                            <span>
                                                Diajukan: {format(new Date(request.created_at), "dd MMM yyyy, HH:mm", { locale: idLocale })}
                                            </span>
                                        </div>
                                    </div>
                                    {(request.status === "pending" || request.status === "submitted") && (
                                        <div className="flex gap-2 flex-shrink-0">
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button variant="outline" size="sm">
                                                        <Eye className="h-4 w-4 mr-1" />
                                                        Detail
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
                                                    <DialogHeader>
                                                        <DialogTitle>Detail Pengajuan: {request.proposed_name}</DialogTitle>
                                                        <DialogDescription>
                                                            Diajukan pada {format(new Date(request.created_at), "dd MMMM yyyy, HH:mm", { locale: idLocale })}
                                                        </DialogDescription>
                                                    </DialogHeader>

                                                    <ScrollArea className="flex-1 pr-4">
                                                        <div className="space-y-6 py-4">
                                                            {/* Organization Info */}
                                                            <div>
                                                                <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                                                                    <div className="bg-primary/10 p-1 rounded">
                                                                        <Inbox className="h-4 w-4 text-primary" />
                                                                    </div>
                                                                    Informasi Organisasi
                                                                </h4>
                                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border p-4 rounded-lg bg-muted/20">
                                                                    <div className="space-y-1">
                                                                        <span className="text-xs text-muted-foreground">Nama Organisasi</span>
                                                                        <div className="font-medium">{request.proposed_name}</div>
                                                                    </div>
                                                                    <div className="space-y-1">
                                                                        <span className="text-xs text-muted-foreground">Slug / URL</span>
                                                                        <code className="text-xs bg-muted px-1 py-0.5 rounded border block w-fit">
                                                                            {request.proposed_slug}
                                                                        </code>
                                                                    </div>
                                                                    <div className="col-span-1 md:col-span-2 space-y-1">
                                                                        <span className="text-xs text-muted-foreground">Deskripsi</span>
                                                                        <div className="text-sm whitespace-pre-wrap leading-relaxed">
                                                                            {request.proposed_description}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <Separator />

                                                            {/* Requester Info */}
                                                            <div>
                                                                <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                                                                    <div className="bg-blue-100 p-1 rounded text-blue-600">
                                                                        <Clock className="h-4 w-4" />
                                                                    </div>
                                                                    Informasi Pemohon
                                                                </h4>
                                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border p-4 rounded-lg bg-muted/20">
                                                                    <div className="space-y-1">
                                                                        <span className="text-xs text-muted-foreground">Nama Pemohon</span>
                                                                        <div className="font-medium">{request.requester_name}</div>
                                                                    </div>
                                                                    <div className="space-y-1">
                                                                        <span className="text-xs text-muted-foreground">Email</span>
                                                                        <div className="font-medium">{request.requester_email}</div>
                                                                    </div>
                                                                    <div className="space-y-1">
                                                                        <span className="text-xs text-muted-foreground">Nomor Telepon</span>
                                                                        <div className="font-medium">{request.requester_phone || "-"}</div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </ScrollArea>

                                                    <DialogFooter className="gap-2 sm:gap-0 pt-4 border-t">
                                                        <Button
                                                            variant="destructive"
                                                            onClick={() => openReject(request)}
                                                        >
                                                            <XCircle className="h-4 w-4 mr-2" />
                                                            Tolak Pengajuan
                                                        </Button>
                                                        <Button
                                                            className="bg-green-600 hover:bg-green-700"
                                                            onClick={() => openApprove(request)}
                                                        >
                                                            <CheckCircle className="h-4 w-4 mr-2" />
                                                            Setujui Pengajuan
                                                        </Button>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>

                                            <Button
                                                variant="default"
                                                size="sm"
                                                className="bg-green-600 hover:bg-green-700"
                                                onClick={() => openApprove(request)}
                                            >
                                                <CheckCircle className="h-4 w-4 mr-1" />
                                                Setujui
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => openReject(request)}
                                            >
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
