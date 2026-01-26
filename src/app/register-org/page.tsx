"use client"

import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Textarea } from "@/components/shared/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/ui/select"
import { RichTextEditor } from "@/components/shared/rich-text-editor"
import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { Building2, ArrowLeft, Loader2, Users, BookOpen, Target, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const categories = [
    { value: "Himpunan", label: "Himpunan Mahasiswa" },
    { value: "UKM", label: "Unit Kegiatan Mahasiswa (UKM)" },
    { value: "BEM", label: "Badan Eksekutif Mahasiswa (BEM)" },
    { value: "Komunitas", label: "Komunitas" },
]

function RegisterOrgForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const from = searchParams.get("from")

    const [name, setName] = useState("")
    const [slug, setSlug] = useState("")
    const [category, setCategory] = useState("")
    const [description, setDescription] = useState("")
    const [vision, setVision] = useState("")
    const [mission, setMission] = useState("")
    const [contactEmail, setContactEmail] = useState("")
    const [contactPhone, setContactPhone] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [autoSlug, setAutoSlug] = useState(true)

    const generateSlug = (text: string) => {
        return text
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-")
            .trim()
    }

    const handleNameChange = (value: string) => {
        setName(value)
        if (autoSlug) {
            setSlug(generateSlug(value))
        }
    }

    const handleSlugChange = (value: string) => {
        setAutoSlug(false)
        setSlug(value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!name.trim() || !category || !description.trim()) {
            alert("Nama, kategori, dan deskripsi wajib diisi")
            return
        }

        setIsSubmitting(true)
        try {
            // In real app, this would call dataProvider.orgRequests.create()
            await new Promise(resolve => setTimeout(resolve, 1500))
            setIsSuccess(true)
        } catch (error) {
            console.error("Failed to submit:", error)
            alert("Gagal mengirim pengajuan. Silakan coba lagi.")
        } finally {
            setIsSubmitting(false)
        }
    }

    const isFormValid = name.trim() && category && description.trim()

    if (isSuccess) {
        return (
            <div className="min-h-screen flex flex-col">
                <TopNav />
                <main className="flex-1 flex items-center justify-center p-4">
                    <Card className="max-w-md w-full text-center">
                        <CardContent className="pt-12 pb-8">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                            </div>
                            <h2 className="text-2xl font-bold mb-2">Pengajuan Terkirim!</h2>
                            <p className="text-muted-foreground mb-6">
                                Pengajuan organisasi <strong>{name}</strong> telah berhasil dikirim.
                                Tim admin akan meninjau dan menghubungi Anda dalam 1-3 hari kerja.
                            </p>
                            <div className="flex flex-col gap-3">
                                <Button asChild>
                                    <Link href="/dashboard">Ke Dashboard</Link>
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/explore">Eksplor Organisasi</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </main>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container max-w-3xl mx-auto px-4 py-8">
                    <Button variant="ghost" className="mb-6" asChild>
                        <Link href={from === "dashboard" ? "/dashboard" : "/explore"}>
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Kembali {from === "dashboard" ? "ke Dashboard" : ""}
                        </Link>
                    </Button>

                    <Card>
                        <CardHeader className="text-center pb-2">
                            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Building2 className="w-7 h-7 text-primary" />
                            </div>
                            <CardTitle className="text-2xl">Daftarkan Organisasi Baru</CardTitle>
                            <CardDescription>
                                Isi form berikut untuk mengajukan pendaftaran organisasi baru di SIMAORKA
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Basic Info */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                        <Building2 className="h-4 w-4" />
                                        Informasi Dasar
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">
                                                Nama Organisasi <span className="text-destructive">*</span>
                                            </Label>
                                            <Input
                                                id="name"
                                                value={name}
                                                onChange={(e) => handleNameChange(e.target.value)}
                                                placeholder="e.g. Himpunan Mahasiswa Informatika"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="slug">URL Slug</Label>
                                            <div className="flex items-center">
                                                <span className="text-sm text-muted-foreground mr-1">simaorka.id/org/</span>
                                                <Input
                                                    id="slug"
                                                    value={slug}
                                                    onChange={(e) => handleSlugChange(e.target.value)}
                                                    placeholder="hmif"
                                                    className="font-mono"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="category">
                                            Kategori <span className="text-destructive">*</span>
                                        </Label>
                                        <Select value={category} onValueChange={setCategory}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih kategori organisasi" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {categories.map((cat) => (
                                                    <SelectItem key={cat.value} value={cat.value}>
                                                        {cat.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="description">
                                            Deskripsi Singkat <span className="text-destructive">*</span>
                                        </Label>
                                        <Textarea
                                            id="description"
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            placeholder="Jelaskan secara singkat tentang organisasi Anda..."
                                            rows={3}
                                        />
                                    </div>
                                </div>

                                {/* Vision & Mission */}
                                <div className="space-y-4 pt-4 border-t">
                                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                        <Target className="h-4 w-4" />
                                        Visi & Misi
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Visi</Label>
                                        <RichTextEditor
                                            value={vision}
                                            onChange={setVision}
                                            placeholder="Visi organisasi Anda..."
                                            minHeight={100}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Misi</Label>
                                        <RichTextEditor
                                            value={mission}
                                            onChange={setMission}
                                            placeholder="Misi organisasi Anda..."
                                            minHeight={100}
                                        />
                                    </div>
                                </div>

                                {/* Contact */}
                                <div className="space-y-4 pt-4 border-t">
                                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                        <Users className="h-4 w-4" />
                                        Kontak
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="contactEmail">Email Organisasi</Label>
                                            <Input
                                                id="contactEmail"
                                                type="email"
                                                value={contactEmail}
                                                onChange={(e) => setContactEmail(e.target.value)}
                                                placeholder="organisasi@univ.ac.id"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="contactPhone">Nomor Telepon</Label>
                                            <Input
                                                id="contactPhone"
                                                type="tel"
                                                value={contactPhone}
                                                onChange={(e) => setContactPhone(e.target.value)}
                                                placeholder="+62 812 3456 7890"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Submit */}
                                <div className="flex items-center justify-end gap-3 pt-4">
                                    <Button type="button" variant="outline" asChild>
                                        <Link href="/explore">Batal</Link>
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={!isFormValid || isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                                Mengirim...
                                            </>
                                        ) : (
                                            "Kirim Pengajuan"
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default function RegisterOrgPage() {
    return (
        <Suspense>
            <RegisterOrgForm />
        </Suspense>
    )
}
