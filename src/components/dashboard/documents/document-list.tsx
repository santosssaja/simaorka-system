"use client"

import { OrgDocument } from "@/data/provider/types"
import { dataProvider } from "@/data/provider"
import { Button } from "@/components/shared/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/shared/ui/table"
import { FileText, Link as LinkIcon, Trash2, Download, ExternalLink } from "lucide-react"
import { format } from "date-fns"
// import { Backend } from "@/backend"
import { useRouter } from "next/navigation"

interface DocumentListProps {
    documents: OrgDocument[]
    isOwner?: boolean // In future check permissions
}

export function DocumentList({ documents, isOwner = true }: DocumentListProps) {
    const router = useRouter()

    const handleDelete = async (doc: OrgDocument) => {
        if (!confirm("Are you sure you want to delete this document?")) return
        try {
            await dataProvider.documents.delete(doc.organization_id, doc.id)
            router.refresh()
        } catch {
            alert("Failed to delete document")
        }
    }

    if (documents.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8 border rounded-lg border-dashed text-muted-foreground">
                <FileText className="h-10 w-10 mb-4 opacity-50" />
                <p>No documents uploaded yet.</p>
            </div>
        )
    }

    return (
        <div className="border rounded-lg">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[50px]"></TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Uploaded</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {documents.map((doc) => (
                        <TableRow key={doc.id}>
                            <TableCell>
                                {doc.type === 'link' ? <LinkIcon className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                            </TableCell>
                            <TableCell className="font-medium">
                                <a href={doc.url} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-2">
                                    {doc.title}
                                </a>
                            </TableCell>
                            <TableCell className="capitalize">{doc.type}</TableCell>
                            <TableCell>{format(new Date(doc.created_at), "MMM d, yyyy")}</TableCell>
                            <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                    <Button variant="ghost" size="icon" asChild>
                                        <a href={doc.url} target="_blank" rel="noopener noreferrer">
                                            {doc.type === 'link' ? <ExternalLink className="h-4 w-4" /> : <Download className="h-4 w-4" />}
                                        </a>
                                    </Button>
                                    {isOwner && (
                                        <Button variant="ghost" size="icon" onClick={() => handleDelete(doc)} className="text-destructive hover:text-destructive/90">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
