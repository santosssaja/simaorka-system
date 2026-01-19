"use client"

import { use, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Textarea } from "@/components/shared/ui/textarea"
import { Switch } from "@/components/shared/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { PageHeader } from "@/components/layout/PageHeader"
import { RichTextEditor } from "@/components/shared/rich-text-editor"
import { dataProvider } from "@/data/provider"
import {
    Settings, Building2, Target, Users, Globe, Lock, Mail, Phone,
    ImageIcon, Loader2, Save, AlertCircle
} from "lucide-react"
import { useOrganization } from "@/data/queries"

export default function OrgSettingsPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const router = useRouter()
    const { data: org, isLoading: orgLoading } = useOrganization(orgId)

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [vision, setVision] = useState("")
    const [mission, setMission] = useState("")
    const [contactEmail, setContactEmail] = useState("")
    const [contactPhone, setContactPhone] = useState("")
    const [logoUrl, setLogoUrl] = useState("")
    const [bannerUrl, setBannerUrl] = useState("")
    const [isPrivate, setIsPrivate] = useState(false)
    const [isOpenMember, setIsOpenMember] = useState(false)
    const [openMemberDeadline, setOpenMemberDeadline] = useState("")
    const [isSaving, setIsSaving] = useState(false)
    const [activeTab, setActiveTab] = useState("general")

    // Load org data when available
    useEffect(() => {
        if (org) {
            setName(org.name || "")
            setDescription(org.description || "")
            setVision(org.vision || "")
            setMission(org.mission || "")
            setContactEmail(org.contact_email || "")
            setContactPhone(org.contact_phone || "")
            setLogoUrl(org.logo_url || "")
            setBannerUrl(org.banner_url || "")
            setIsPrivate(org.is_private || false)
            setIsOpenMember(org.is_open_member || false)
            setOpenMemberDeadline(org.open_member_deadline || "")
        }
    }, [org])

    const handleSave = async () => {
        setIsSaving(true)
        try {
            await dataProvider.org.update(orgId, {
                name,
                description,
                vision,
                mission,
                contact_email: contactEmail,
                contact_phone: contactPhone,
                logo_url: logoUrl,
                banner_url: bannerUrl,
                is_private: isPrivate,
                is_open_member: isOpenMember,
                open_member_deadline: openMemberDeadline || undefined,
            })
            router.refresh()
            alert("Pengaturan berhasil disimpan!")
        } catch (error) {
            console.error("Failed to save:", error)
            alert("Gagal menyimpan pengaturan")
        } finally {
            setIsSaving(false)
        }
    }

    if (orgLoading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        )
    }

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Pengaturan Organisasi"
                description="Kelola informasi dan pengaturan organisasi"
            />

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full max-w-lg grid-cols-4">
                    <TabsTrigger value="general">Umum</TabsTrigger>
                    <TabsTrigger value="branding">Branding</TabsTrigger>
                    <TabsTrigger value="membership">Keanggotaan</TabsTrigger>
                    <TabsTrigger value="danger">Bahaya</TabsTrigger>
                </TabsList>

                {/* General Settings */}
                <TabsContent value="general" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Building2 className="h-5 w-5" />
                                Informasi Dasar
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Nama Organisasi</Label>
                                <Input
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Nama organisasi"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Deskripsi Singkat</Label>
                                <Textarea
                                    id="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Deskripsi organisasi"
                                    rows={3}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Target className="h-5 w-5" />
                                Visi & Misi
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Visi</Label>
                                <RichTextEditor
                                    value={vision}
                                    onChange={setVision}
                                    placeholder="Visi organisasi..."
                                    minHeight={100}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Misi</Label>
                                <RichTextEditor
                                    value={mission}
                                    onChange={setMission}
                                    placeholder="Misi organisasi..."
                                    minHeight={100}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Mail className="h-5 w-5" />
                                Kontak
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="contactEmail">Email</Label>
                                <Input
                                    id="contactEmail"
                                    type="email"
                                    value={contactEmail}
                                    onChange={(e) => setContactEmail(e.target.value)}
                                    placeholder="email@organisasi.id"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contactPhone">Telepon</Label>
                                <Input
                                    id="contactPhone"
                                    type="tel"
                                    value={contactPhone}
                                    onChange={(e) => setContactPhone(e.target.value)}
                                    placeholder="+62 812 3456 7890"
                                />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Branding Settings */}
                <TabsContent value="branding" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ImageIcon className="h-5 w-5" />
                                Logo & Banner
                            </CardTitle>
                            <CardDescription>
                                Atur tampilan visual organisasi
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="logoUrl">URL Logo</Label>
                                <Input
                                    id="logoUrl"
                                    type="url"
                                    value={logoUrl}
                                    onChange={(e) => setLogoUrl(e.target.value)}
                                    placeholder="https://example.com/logo.png"
                                />
                                {logoUrl && (
                                    <div className="mt-2 w-24 h-24 rounded-lg border bg-muted overflow-hidden">
                                        <img src={logoUrl} alt="Logo preview" className="w-full h-full object-contain" />
                                    </div>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="bannerUrl">URL Banner</Label>
                                <Input
                                    id="bannerUrl"
                                    type="url"
                                    value={bannerUrl}
                                    onChange={(e) => setBannerUrl(e.target.value)}
                                    placeholder="https://example.com/banner.jpg"
                                />
                                {bannerUrl && (
                                    <div className="mt-2 aspect-[3/1] max-w-md rounded-lg border bg-muted overflow-hidden">
                                        <img src={bannerUrl} alt="Banner preview" className="w-full h-full object-cover" />
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Membership Settings */}
                <TabsContent value="membership" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5" />
                                Pengaturan Keanggotaan
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                                <div className="flex items-center gap-3">
                                    {isPrivate ? <Lock className="h-5 w-5" /> : <Globe className="h-5 w-5" />}
                                    <div>
                                        <p className="font-medium">Organisasi Privat</p>
                                        <p className="text-sm text-muted-foreground">
                                            {isPrivate
                                                ? "Hanya anggota yang bisa melihat konten"
                                                : "Semua orang bisa melihat profil organisasi"}
                                        </p>
                                    </div>
                                </div>
                                <Switch checked={isPrivate} onCheckedChange={setIsPrivate} />
                            </div>

                            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                                <div className="flex items-center gap-3">
                                    <Users className="h-5 w-5" />
                                    <div>
                                        <p className="font-medium">Buka Pendaftaran Anggota</p>
                                        <p className="text-sm text-muted-foreground">
                                            Izinkan pengguna untuk mendaftar menjadi anggota
                                        </p>
                                    </div>
                                </div>
                                <Switch checked={isOpenMember} onCheckedChange={setIsOpenMember} />
                            </div>

                            {isOpenMember && (
                                <div className="space-y-2 pl-4 border-l-2 border-primary/30">
                                    <Label htmlFor="deadline">Batas Waktu Pendaftaran</Label>
                                    <Input
                                        id="deadline"
                                        type="date"
                                        value={openMemberDeadline}
                                        onChange={(e) => setOpenMemberDeadline(e.target.value)}
                                    />
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Danger Zone */}
                <TabsContent value="danger" className="space-y-6 mt-6">
                    <Card className="border-destructive/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-destructive">
                                <AlertCircle className="h-5 w-5" />
                                Zona Berbahaya
                            </CardTitle>
                            <CardDescription>
                                Aksi yang tidak dapat dibatalkan
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-lg border border-destructive/30 bg-destructive/5">
                                <div>
                                    <p className="font-medium">Arsipkan Organisasi</p>
                                    <p className="text-sm text-muted-foreground">
                                        Organisasi akan disembunyikan dari publik
                                    </p>
                                </div>
                                <Button variant="outline" size="sm">
                                    Arsipkan
                                </Button>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-lg border border-destructive/30 bg-destructive/5">
                                <div>
                                    <p className="font-medium text-destructive">Hapus Organisasi</p>
                                    <p className="text-sm text-muted-foreground">
                                        Semua data akan dihapus permanen
                                    </p>
                                </div>
                                <Button variant="destructive" size="sm">
                                    Hapus
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Save Button */}
            <div className="flex justify-end sticky bottom-4">
                <Button onClick={handleSave} disabled={isSaving} size="lg">
                    {isSaving ? (
                        <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Menyimpan...
                        </>
                    ) : (
                        <>
                            <Save className="h-4 w-4 mr-2" />
                            Simpan Pengaturan
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}
