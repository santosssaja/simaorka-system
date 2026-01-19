"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Textarea } from "@/components/shared/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { PageHeader } from "@/components/layout/PageHeader"
import { RichTextEditor } from "@/components/shared/rich-text-editor"
import { dataProvider } from "@/data/provider"
import { ArrowLeft, Eye, Edit3, Loader2, FileText, ImageIcon, Calendar } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import Link from "next/link"

function generateSlug(title: string): string {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim()
}

export default function CreateNewsPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const router = useRouter()

    const [title, setTitle] = useState("")
    const [slug, setSlug] = useState("")
    const [summary, setSummary] = useState("")
    const [content, setContent] = useState("")
    const [coverImage, setCoverImage] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [activeTab, setActiveTab] = useState("editor")
    const [autoSlug, setAutoSlug] = useState(true)

    const handleTitleChange = (value: string) => {
        setTitle(value)
        if (autoSlug) {
            setSlug(generateSlug(value))
        }
    }

    const handleSlugChange = (value: string) => {
        setAutoSlug(false)
        setSlug(value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
    }

    const handleSubmit = async () => {
        if (!title.trim() || !content.trim()) {
            alert("Judul dan konten wajib diisi")
            return
        }

        setIsSubmitting(true)
        try {
            await dataProvider.news.create(orgId, {
                organization_id: orgId,
                title: title.trim(),
                slug: slug || generateSlug(title),
                summary: summary.trim(),
                content: content,
                cover_image_url: coverImage.trim() || undefined,
                status: "published",
            })
            router.push(`/org/${orgId}/dashboard`)
            router.refresh()
        } catch (error) {
            console.error("Failed to create news:", error)
            alert("Gagal membuat berita. Silakan coba lagi.")
        } finally {
            setIsSubmitting(false)
        }
    }

    const isFormValid = title.trim() && content.trim()

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Buat Berita"
                description="Tulis berita baru untuk dipublikasikan"
                actions={
                    <Button variant="outline" asChild>
                        <Link href={`/org/${orgId}/dashboard`}>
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
                                    Judul Berita <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="title"
                                    value={title}
                                    onChange={(e) => handleTitleChange(e.target.value)}
                                    placeholder="Masukkan judul berita..."
                                    maxLength={200}
                                />
                            </div>

                            {/* Slug */}
                            <div className="space-y-2">
                                <Label htmlFor="slug">URL Slug</Label>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-muted-foreground">/news/</span>
                                    <Input
                                        id="slug"
                                        value={slug}
                                        onChange={(e) => handleSlugChange(e.target.value)}
                                        placeholder="url-berita"
                                        className="font-mono text-sm"
                                    />
                                </div>
                            </div>

                            {/* Cover Image */}
                            <div className="space-y-2">
                                <Label htmlFor="coverImage">
                                    URL Gambar Cover
                                </Label>
                                <div className="flex gap-2">
                                    <Input
                                        id="coverImage"
                                        value={coverImage}
                                        onChange={(e) => setCoverImage(e.target.value)}
                                        placeholder="https://example.com/image.jpg"
                                        type="url"
                                    />
                                </div>
                                {coverImage && (
                                    <div className="mt-2 h-32 w-full rounded-lg bg-muted overflow-hidden">
                                        <img
                                            src={coverImage}
                                            alt="Cover preview"
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none"
                                            }}
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Summary */}
                            <div className="space-y-2">
                                <Label htmlFor="summary">Ringkasan</Label>
                                <Textarea
                                    id="summary"
                                    value={summary}
                                    onChange={(e) => setSummary(e.target.value)}
                                    placeholder="Tulis ringkasan singkat berita..."
                                    rows={3}
                                    maxLength={500}
                                />
                                <p className="text-xs text-muted-foreground text-right">
                                    {summary.length}/500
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
                                    placeholder="Tulis konten berita di sini..."
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3">
                        <Button variant="outline" asChild>
                            <Link href={`/org/${orgId}/dashboard`}>Batal</Link>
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
                                Preview Berita
                            </div>
                        </CardHeader>
                        <CardContent>
                            {!title && !content ? (
                                <div className="text-center py-12 text-muted-foreground">
                                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Mulai menulis untuk melihat preview</p>
                                </div>
                            ) : (
                                <article className="max-w-3xl mx-auto">
                                    {/* Cover Image */}
                                    {coverImage ? (
                                        <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted mb-6">
                                            <img
                                                src={coverImage}
                                                alt="Cover"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.currentTarget.src = ""
                                                    e.currentTarget.alt = "Gambar tidak dapat dimuat"
                                                }}
                                            />
                                        </div>
                                    ) : (
                                        <div className="aspect-video w-full rounded-lg bg-muted/50 flex items-center justify-center mb-6">
                                            <ImageIcon className="h-12 w-12 text-muted-foreground/30" />
                                        </div>
                                    )}

                                    {/* Meta */}
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-4 w-4" />
                                            {format(new Date(), "dd MMMM yyyy", { locale: idLocale })}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h1 className="text-3xl font-bold mb-4">
                                        {title || "(Judul kosong)"}
                                    </h1>

                                    {/* Summary */}
                                    {summary && (
                                        <p className="text-lg text-muted-foreground mb-6 italic">
                                            {summary}
                                        </p>
                                    )}

                                    {/* Content */}
                                    <div
                                        className="prose prose-lg dark:prose-invert max-w-none"
                                        dangerouslySetInnerHTML={{
                                            __html: content || "<p class='text-muted-foreground'>(Konten kosong)</p>"
                                        }}
                                    />
                                </article>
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
