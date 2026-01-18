"use client"

import { useState } from "react"
import { Button } from "@/components/shared/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/shared/ui/dialog"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Backend } from "@/backend"
import { Upload, Link as LinkIcon, FileText } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { useRouter } from "next/navigation"

interface UploadDocumentDialogProps {
    orgId: string
    onSuccess?: () => void
}

export function UploadDocumentDialog({ orgId, onSuccess }: UploadDocumentDialogProps) {
    const [open, setOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [title, setTitle] = useState("")
    const [file, setFile] = useState<File | null>(null)
    const [url, setUrl] = useState("")
    const [activeTab, setActiveTab] = useState("file")
    const router = useRouter()

    const handleUpload = async () => {
        try {
            setIsLoading(true)

            const docType = activeTab === "file" ? "file" : "link"
            const docUrl = activeTab === "file" ? (file ? file.name : "#") : url // Initial URL, repository handles file upload

            if (activeTab === "file" && !file) {
                alert("Please select a file")
                return
            }

            if (activeTab === "link" && !url) {
                alert("Please enter a URL")
                return
            }

            await Backend.documents.upload(
                {
                    organization_id: orgId,
                    title: title || (file ? file.name : "Untitled Link"),
                    url: docUrl,
                    type: docType,
                    size_bytes: file ? file.size : 0,
                    created_at: new Date().toISOString() // will be overwritten by backend or DB usually, but required by type? No, Omit<..., "created_at"> in interface
                    // Actually interface says Omit<OrgDocument, "id" | "created_at"> so we don't need to pass created_at
                } as any, // Type assertion because repository interface says Omit<..., "id" | "created_at"> but implementation might expect compatible object
                activeTab === "file" ? file! : undefined
            )

            setOpen(false)
            setTitle("")
            setFile(null)
            setUrl("")
            router.refresh()
            if (onSuccess) onSuccess()
        } catch (error) {
            console.error("Upload failed", error)
            alert("Failed to upload document")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Document
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add Document</DialogTitle>
                    <DialogDescription>
                        Upload a file or add a link to an external resource.
                    </DialogDescription>
                </DialogHeader>

                <Tabs defaultValue="file" value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="file">File Upload</TabsTrigger>
                        <TabsTrigger value="link">External Link</TabsTrigger>
                    </TabsList>

                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Title (Optional)</Label>
                            <Input
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Display name for this document"
                            />
                        </div>

                        <TabsContent value="file" className="mt-0">
                            <div className="grid gap-2">
                                <Label htmlFor="file">File</Label>
                                <Input
                                    id="file"
                                    type="file"
                                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                                />
                            </div>
                        </TabsContent>

                        <TabsContent value="link" className="mt-0">
                            <div className="grid gap-2">
                                <Label htmlFor="url">URL</Label>
                                <Input
                                    id="url"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder="https://example.com/doc"
                                />
                            </div>
                        </TabsContent>
                    </div>
                </Tabs>

                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleUpload} disabled={isLoading}>
                        {isLoading ? "Uploading..." : "Add Document"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
