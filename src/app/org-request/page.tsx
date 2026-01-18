"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/shared/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Textarea } from "@/components/shared/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shared/ui/select"
import { TopNav } from "@/components/layout/TopNav"
import { PageHeader } from "@/components/layout/PageHeader"
import { ArrowLeft, Building2, CheckCircle, Loader2 } from "lucide-react"

const categories = [
    { value: "himpunan", label: "Himpunan Mahasiswa" },
    { value: "ukm", label: "Unit Kegiatan Mahasiswa (UKM)" },
    { value: "bem", label: "Badan Eksekutif Mahasiswa (BEM)" },
    { value: "komunitas", label: "Komunitas" },
    { value: "lainnya", label: "Lainnya" },
]

export default function OrgRequestPage() {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        description: "",
        vision: "",
        mission: "",
        contactEmail: "",
        contactName: "",
        contactNim: "",
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSubmitting(false)
        setIsSubmitted(true)
    }

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-muted/20">
                <TopNav />
                <div className="container py-16 text-center max-w-lg mx-auto">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="h-10 w-10 text-green-600" />
                    </div>
                    <h1 className="text-2xl font-bold mb-4">Pengajuan Terkirim!</h1>
                    <p className="text-muted-foreground mb-8">
                        Terima kasih telah mengajukan organisasi baru. Tim admin kampus akan meninjau pengajuanmu dalam 3-5 hari kerja.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Button variant="outline" asChild>
                            <Link href="/">Kembali ke Beranda</Link>
                        </Button>
                        <Button asChild>
                            <Link href="/explore">Eksplor Organisasi</Link>
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-muted/20">
            <TopNav />

            <div className="container py-8 max-w-2xl">
                <Button variant="ghost" className="mb-6" asChild>
                    <Link href="/">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Kembali
                    </Link>
                </Button>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                                <Building2 className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <CardTitle>Ajukan Organisasi Baru</CardTitle>
                                <CardDescription>
                                    Isi formulir berikut untuk mengajukan organisasi baru
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Basic Info */}
                            <div className="space-y-4">
                                <h3 className="font-medium">Informasi Organisasi</h3>

                                <div className="grid gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Nama Organisasi *</Label>
                                        <Input
                                            id="name"
                                            placeholder="Contoh: Himpunan Mahasiswa Informatika"
                                            value={formData.name}
                                            onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="category">Kategori *</Label>
                                        <Select
                                            value={formData.category}
                                            onValueChange={value => setFormData(prev => ({ ...prev, category: value }))}
                                            required
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih kategori" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {categories.map(cat => (
                                                    <SelectItem key={cat.value} value={cat.value}>
                                                        {cat.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="description">Deskripsi Singkat *</Label>
                                        <Textarea
                                            id="description"
                                            placeholder="Jelaskan tujuan dan fokus organisasi ini..."
                                            value={formData.description}
                                            onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                            rows={3}
                                            required
                                        />
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="vision">Visi</Label>
                                            <Textarea
                                                id="vision"
                                                placeholder="Visi organisasi..."
                                                value={formData.vision}
                                                onChange={e => setFormData(prev => ({ ...prev, vision: e.target.value }))}
                                                rows={2}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="mission">Misi</Label>
                                            <Textarea
                                                id="mission"
                                                placeholder="Misi organisasi..."
                                                value={formData.mission}
                                                onChange={e => setFormData(prev => ({ ...prev, mission: e.target.value }))}
                                                rows={2}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="space-y-4">
                                <h3 className="font-medium">Kontak Penanggung Jawab</h3>

                                <div className="grid gap-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="contactName">Nama Lengkap *</Label>
                                            <Input
                                                id="contactName"
                                                placeholder="Nama penanggung jawab"
                                                value={formData.contactName}
                                                onChange={e => setFormData(prev => ({ ...prev, contactName: e.target.value }))}
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="contactNim">NIM *</Label>
                                            <Input
                                                id="contactNim"
                                                placeholder="Nomor Induk Mahasiswa"
                                                value={formData.contactNim}
                                                onChange={e => setFormData(prev => ({ ...prev, contactNim: e.target.value }))}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="contactEmail">Email Kontak *</Label>
                                        <Input
                                            id="contactEmail"
                                            type="email"
                                            placeholder="email@univ.ac.id"
                                            value={formData.contactEmail}
                                            onChange={e => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
                                <p className="font-medium text-foreground mb-2">Proses Pengajuan:</p>
                                <ol className="list-decimal list-inside space-y-1">
                                    <li>Pengajuan akan ditinjau oleh admin kampus</li>
                                    <li>Proses review memakan waktu 3-5 hari kerja</li>
                                    <li>Kamu akan menerima notifikasi email tentang status</li>
                                    <li>Jika disetujui, kamu akan menjadi admin organisasi</li>
                                </ol>
                            </div>

                            <Button type="submit" className="w-full h-12" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Mengirim...
                                    </>
                                ) : (
                                    "Ajukan Organisasi"
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
