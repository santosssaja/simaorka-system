"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Switch } from "@/components/shared/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { RichTextEditor } from "@/components/shared/rich-text-editor"
import { dataProvider } from "@/data/provider"
import { ArrowLeft, Eye, Edit3, Pin, Loader2, Megaphone } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import Link from "next/link"

export default function CreateAnnouncementPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const router = useRouter()

    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [isPinned, setIsPinned] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [activeTab, setActiveTab] = useState("editor")

    const handleSubmit = async () => {
        if (!title.trim() || !content.trim()) {
            alert("Judul dan konten wajib diisi")
            return
        }

        setIsSubmitting(true)
        try {
            await dataProvider.announcements.create(orgId, {
                organization_id: orgId,
                title: title.trim(),
                content: content,
                is_pinned: isPinned,
            })
            router.push(`/org/${orgId}/announcements`)
            router.refresh()
        } catch (error) {
            console.error("Failed to create announcement:", error)
            alert("Gagal membuat pengumuman. Silakan coba lagi.")
        } finally {
            setIsSubmitting(false)
        }
    }

    const isFormValid = title.trim() && content.trim()

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Buat Pengumuman"
                description="Buat pengumuman baru untuk anggota organisasi"
                actions={
                    <Button variant="outline" asChild>
                        <Link href={`/org/${orgId}/announcements`}>
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Kembali
                        </Link>
                    </Button>
                }
            />

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full max-w-md grid-cols-2">
                    <TabsTrigger value="editor" className="gap-2">
                        <Edit3 className="h-4 w-4" />
                        Editor
                    </TabsTrigger>
                    <TabsTrigger value="preview" className="gap-2">
                        <Eye className="h-4 w-4" />
                        Preview
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="editor" className="space-y-6">
                    <Card>
                        <CardContent className="p-6 space-y-6">
                            {/* Title */}
                            <div className="space-y-2">
                                <Label htmlFor="title">
                                    Judul Pengumuman <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Masukkan judul pengumuman..."
                                    maxLength={200}
                                />
                                <p className="text-xs text-muted-foreground text-right">
                                    {title.length}/200
                                </p>
                            </div>

                            {/* Content */}
                            <div className="space-y-2">
                                <Label>
                                    Konten <span className="text-destructive">*</span>
                                </Label>
                                <RichTextEditor
                                    value={content}
                                    onChange={setContent}
                                    placeholder="Tulis pengumuman di sini..."
                                />
                            </div>

                            {/* Pin Toggle */}
                            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                                <div className="flex items-center gap-3">
                                    <Pin className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Sematkan Pengumuman</p>
                                        <p className="text-sm text-muted-foreground">
                                            Pengumuman akan tampil di bagian atas
                                        </p>
                                    </div>
                                </div>
                                <Switch
                                    checked={isPinned}
                                    onCheckedChange={setIsPinned}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3">
                        <Button variant="outline" asChild>
                            <Link href={`/org/${orgId}/announcements`}>Batal</Link>
                        </Button>
                        <Button
                            onClick={handleSubmit}
                            disabled={!isFormValid || isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Mempublikasikan...
                                </>
                            ) : (
                                "Publikasikan"
                            )}
                        </Button>
                    </div>
                </TabsContent>

                <TabsContent value="preview">
                    <Card>
                        <CardHeader className="pb-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Eye className="h-4 w-4" />
                                Preview Pengumuman
                            </div>
                        </CardHeader>
                        <CardContent>
                            {!title && !content ? (
                                <div className="text-center py-12 text-muted-foreground">
                                    <Megaphone className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Mulai menulis untuk melihat preview</p>
                                </div>
                            ) : (
                                <div className="border rounded-lg p-6">
                                    {/* Preview Header */}
                                    <div className="flex items-center gap-2 mb-4">
                                        {isPinned && (
                                            <Badge variant="default" className="bg-primary">
                                                <Pin className="h-3 w-3 mr-1" />
                                                Disematkan
                                            </Badge>
                                        )}
                                        <span className="text-xs text-muted-foreground">
                                            {format(new Date(), "dd MMM yyyy, HH:mm", { locale: idLocale })}
                                        </span>
                                    </div>

                                    {/* Preview Title */}
                                    <h2 className="text-xl font-semibold mb-4">
                                        {title || "(Judul kosong)"}
                                    </h2>

                                    {/* Preview Content */}
                                    <div
                                        className="prose prose-sm dark:prose-invert max-w-none"
                                        dangerouslySetInnerHTML={{
                                            __html: content || "<p class='text-muted-foreground'>(Konten kosong)</p>"
                                        }}
                                    />

                                    {/* Author */}
                                    <p className="text-xs text-muted-foreground mt-6 pt-4 border-t">
                                        Oleh: Admin Organisasi
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Actions in Preview */}
                    <div className="flex items-center justify-end gap-3 mt-6">
                        <Button variant="outline" onClick={() => setActiveTab("editor")}>
                            <Edit3 className="h-4 w-4 mr-2" />
                            Edit Lagi
                        </Button>
                        <Button
                            onClick={handleSubmit}
                            disabled={!isFormValid || isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Mempublikasikan...
                                </>
                            ) : (
                                "Publikasikan"
                            )}
                        </Button>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
