"use client"

import { use } from "react"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { Input } from "@/components/shared/ui/input"
import { useDocuments } from "@/data/queries"
import { FileText, Plus, Search, Download, Eye, Folder, File, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { OrgDocument } from "@/data/provider/types"

const typeIcons: Record<string, typeof FileText> = {
    file: File,
    link: FileText,
}

export default function DocumentsPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: documents = [], isLoading } = useDocuments(orgId)

    const formatFileSize = (bytes?: number) => {
        if (!bytes) return "-"
        if (bytes < 1024) return `${bytes} B`
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    }

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Dokumen"
                description="Arsip dokumen organisasi"
                actions={
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Upload Dokumen
                    </Button>
                }
            />

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Cari dokumen..." className="pl-10" />
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm">Semua</Button>
                    <Button variant="ghost" size="sm">File</Button>
                    <Button variant="ghost" size="sm">Link</Button>
                </div>
            </div>

            {/* Documents List */}
            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : documents.length === 0 ? (
                <Card className="p-12 text-center">
                    <Folder className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Belum Ada Dokumen</h3>
                    <p className="text-muted-foreground mb-4">
                        Upload dokumen pertama untuk organisasi ini.
                    </p>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Upload Dokumen
                    </Button>
                </Card>
            ) : (
                <div className="space-y-3">
                    {documents.map((doc: OrgDocument) => {
                        const IconComponent = typeIcons[doc.type] || FileText
                        return (
                            <Card key={doc.id} className="hover:shadow-md transition-shadow">
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <IconComponent className="h-6 w-6 text-primary" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-medium truncate">{doc.title}</h3>
                                            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                                                <Badge variant="secondary" className="text-xs">
                                                    {doc.type === "file" ? "File" : "Link"}
                                                </Badge>
                                                {doc.size_bytes && (
                                                    <span>{formatFileSize(doc.size_bytes)}</span>
                                                )}
                                                <span>
                                                    {format(new Date(doc.created_at), "dd MMM yyyy", { locale: idLocale })}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="sm">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="sm">
                                                <Download className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
