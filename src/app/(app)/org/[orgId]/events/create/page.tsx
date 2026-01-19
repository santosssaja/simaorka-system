"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Switch } from "@/components/shared/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { RichTextEditor } from "@/components/shared/rich-text-editor"
import { dataProvider } from "@/data/provider"
import { ArrowLeft, Eye, Edit3, Loader2, Calendar, MapPin, Clock, Users, Globe, Lock } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import Link from "next/link"

export default function CreateEventPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const router = useRouter()

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [location, setLocation] = useState("")
    const [startDate, setStartDate] = useState("")
    const [startTime, setStartTime] = useState("")
    const [endDate, setEndDate] = useState("")
    const [endTime, setEndTime] = useState("")
    const [maxAttendees, setMaxAttendees] = useState("")
    const [isPublic, setIsPublic] = useState(true)
    const [coverImage, setCoverImage] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [activeTab, setActiveTab] = useState("editor")

    const handleSubmit = async () => {
        if (!title.trim() || !startDate || !startTime) {
            alert("Judul, tanggal mulai, dan waktu mulai wajib diisi")
            return
        }

        const startDateTime = new Date(`${startDate}T${startTime}`)
        const endDateTime = endDate && endTime ? new Date(`${endDate}T${endTime}`) : undefined

        setIsSubmitting(true)
        try {
            await dataProvider.events.create(orgId, {
                organization_id: orgId,
                title: title.trim(),
                description: description,
                location: location.trim(),
                start_at: startDateTime.toISOString(),
                end_at: endDateTime?.toISOString() || startDateTime.toISOString(),
                max_attendees: maxAttendees ? parseInt(maxAttendees) : undefined,
                is_public: isPublic,
            })
            router.push(`/org/${orgId}/events`)
            router.refresh()
        } catch (error) {
            console.error("Failed to create event:", error)
            alert("Gagal membuat acara. Silakan coba lagi.")
        } finally {
            setIsSubmitting(false)
        }
    }

    const isFormValid = title.trim() && startDate && startTime

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Buat Acara"
                description="Buat acara baru untuk organisasi"
                actions={
                    <Button variant="outline" asChild>
                        <Link href={`/org/${orgId}/events`}>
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
                                    Nama Acara <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Masukkan nama acara..."
                                    maxLength={200}
                                />
                            </div>

                            {/* Cover Image */}
                            <div className="space-y-2">
                                <Label htmlFor="coverImage">URL Gambar Cover</Label>
                                <Input
                                    id="coverImage"
                                    value={coverImage}
                                    onChange={(e) => setCoverImage(e.target.value)}
                                    placeholder="https://example.com/image.jpg"
                                    type="url"
                                />
                            </div>

                            {/* Date & Time */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="startDate">
                                        Tanggal Mulai <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="startDate"
                                        type="date"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="startTime">
                                        Waktu Mulai <span className="text-destructive">*</span>
                                    </Label>
                                    <Input
                                        id="startTime"
                                        type="time"
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="endDate">Tanggal Selesai</Label>
                                    <Input
                                        id="endDate"
                                        type="date"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="endTime">Waktu Selesai</Label>
                                    <Input
                                        id="endTime"
                                        type="time"
                                        value={endTime}
                                        onChange={(e) => setEndTime(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Location */}
                            <div className="space-y-2">
                                <Label htmlFor="location">Lokasi</Label>
                                <Input
                                    id="location"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    placeholder="Gedung A, Ruang 101"
                                />
                            </div>

                            {/* Max Attendees */}
                            <div className="space-y-2">
                                <Label htmlFor="maxAttendees">Kapasitas Peserta (kosongkan jika tidak terbatas)</Label>
                                <Input
                                    id="maxAttendees"
                                    type="number"
                                    min="1"
                                    value={maxAttendees}
                                    onChange={(e) => setMaxAttendees(e.target.value)}
                                    placeholder="100"
                                />
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label>Deskripsi</Label>
                                <RichTextEditor
                                    value={description}
                                    onChange={setDescription}
                                    placeholder="Tulis deskripsi acara di sini..."
                                    minHeight={150}
                                />
                            </div>

                            {/* Public Toggle */}
                            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                                <div className="flex items-center gap-3">
                                    {isPublic ? (
                                        <Globe className="h-5 w-5 text-muted-foreground" />
                                    ) : (
                                        <Lock className="h-5 w-5 text-muted-foreground" />
                                    )}
                                    <div>
                                        <p className="font-medium">Acara Publik</p>
                                        <p className="text-sm text-muted-foreground">
                                            {isPublic ? "Dapat dilihat oleh semua orang" : "Hanya anggota organisasi"}
                                        </p>
                                    </div>
                                </div>
                                <Switch
                                    checked={isPublic}
                                    onCheckedChange={setIsPublic}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3">
                        <Button variant="outline" asChild>
                            <Link href={`/org/${orgId}/events`}>Batal</Link>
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
                        <CardContent className="p-6">
                            {!title && !startDate ? (
                                <div className="text-center py-12 text-muted-foreground">
                                    <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Isi form untuk melihat preview</p>
                                </div>
                            ) : (
                                <div className="max-w-3xl mx-auto">
                                    {/* Cover Image */}
                                    {coverImage && (
                                        <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted mb-6">
                                            <img
                                                src={coverImage}
                                                alt="Cover"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    )}

                                    {/* Header */}
                                    <div className="flex items-start justify-between gap-4 mb-6">
                                        <div>
                                            <Badge variant={isPublic ? "default" : "secondary"} className="mb-2">
                                                {isPublic ? <Globe className="h-3 w-3 mr-1" /> : <Lock className="h-3 w-3 mr-1" />}
                                                {isPublic ? "Publik" : "Privat"}
                                            </Badge>
                                            <h1 className="text-2xl font-bold">{title || "(Nama acara)"}</h1>
                                        </div>
                                    </div>

                                    {/* Meta Info */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg mb-6">
                                        <div className="flex items-center gap-3">
                                            <Calendar className="h-5 w-5 text-primary" />
                                            <div>
                                                <p className="text-sm text-muted-foreground">Tanggal</p>
                                                <p className="font-medium">
                                                    {startDate
                                                        ? format(new Date(startDate), "dd MMMM yyyy", { locale: idLocale })
                                                        : "-"}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Clock className="h-5 w-5 text-primary" />
                                            <div>
                                                <p className="text-sm text-muted-foreground">Waktu</p>
                                                <p className="font-medium">{startTime || "-"} {endTime && `- ${endTime}`}</p>
                                            </div>
                                        </div>
                                        {location && (
                                            <div className="flex items-center gap-3">
                                                <MapPin className="h-5 w-5 text-primary" />
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Lokasi</p>
                                                    <p className="font-medium">{location}</p>
                                                </div>
                                            </div>
                                        )}
                                        {maxAttendees && (
                                            <div className="flex items-center gap-3">
                                                <Users className="h-5 w-5 text-primary" />
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Kapasitas</p>
                                                    <p className="font-medium">{maxAttendees} peserta</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Description */}
                                    {description && (
                                        <div>
                                            <h2 className="font-semibold mb-3">Deskripsi</h2>
                                            <div
                                                className="prose prose-sm dark:prose-invert max-w-none"
                                                dangerouslySetInnerHTML={{ __html: description }}
                                            />
                                        </div>
                                    )}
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
