"use client"

import { useState, useEffect, useRef } from "react"
import { API_URL } from "@/lib/config"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Textarea } from "@/components/shared/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Badge } from "@/components/shared/ui/badge"
import { useToast } from "@/components/shared/ui/use-toast"
import { useMe, useMyProfile, useUpdateProfile, useUpdateAvatar, useChangePassword } from "@/data/queries"
import {
    User, Mail, Camera, GraduationCap, X,
    Loader2, Save, Shield, Key, Bell, Palette, Edit2
} from "lucide-react"

export default function ProfilePage() {
    const { data: user, isLoading: userLoading } = useMe()
    const { data: profile, isLoading: profileLoading } = useMyProfile()
    const updateProfileMutation = useUpdateProfile()
    const updateAvatarMutation = useUpdateAvatar()
    const changePasswordMutation = useChangePassword()
    const fileInputRef = useRef<HTMLInputElement>(null)

    const [isEditing, setIsEditing] = useState(false)
    const [fullName, setFullName] = useState("")
    const [nim, setNim] = useState("")
    const [faculty, setFaculty] = useState("")
    const [major, setMajor] = useState("")
    const [entryYear, setEntryYear] = useState("")
    const [bio, setBio] = useState("")

    // Derived state for saving
    const isSaving = updateProfileMutation.isPending || updateAvatarMutation.isPending
    const [activeTab, setActiveTab] = useState("profile")

    useEffect(() => {
        if (profile) {
            setFullName(profile.full_name || user?.full_name || "")
            setNim(profile.nim || "")
            setFaculty(profile.faculty || "")
            setMajor(profile.major || "")
            setEntryYear(profile.entry_year?.toString() || "")
            setBio(profile.bio || "")
        } else if (user) {
            setFullName(user.full_name || "")
        }
    }, [profile, user])

    const { toast } = useToast()

    // ... existing code ...

    const handleSave = async () => {
        try {
            await updateProfileMutation.mutateAsync({
                full_name: fullName,
                nim,
                faculty,
                major,
                entry_year: entryYear ? parseInt(entryYear) : undefined,
                bio,
            })
            setIsEditing(false)
            toast({
                title: "Berhasil",
                description: "Profil berhasil disimpan!",
            })
        } catch (error) {
            console.error("Failed to save:", error)
            toast({
                variant: "destructive",
                title: "Gagal",
                description: "Gagal menyimpan profil.",
            })
        }
    }

    const handleAvatarClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast({
                    variant: "destructive",
                    title: "File terlalu besar",
                    description: "Ukuran file maksimal 5MB.",
                })
                return
            }
            try {
                await updateAvatarMutation.mutateAsync(file)
                toast({
                    title: "Berhasil",
                    description: "Foto profil berhasil diperbarui!",
                })
            } catch (error) {
                console.error("Upload failed", error)
                toast({
                    variant: "destructive",
                    title: "Gagal",
                    description: "Gagal mengupload foto.",
                })
            }
        }
    }



    const handleCancel = () => {
        setIsEditing(false)
        // Reset form
        if (profile) {
            setFullName(profile.full_name || user?.full_name || "")
            setNim(profile.nim || "")
            setFaculty(profile.faculty || "")
            setMajor(profile.major || "")
            setEntryYear(profile.entry_year?.toString() || "")
            setBio(profile.bio || "")
        } else if (user) {
            setFullName(user.full_name || "")
        }
    }

    const isLoading = userLoading || profileLoading

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        )
    }

    // Display values (fallback to empty dashes if not set)
    const displayValue = (val: string | undefined | null) => val || "-"

    // Helper to clean up the backend's messy URL format
    // Helper to format profile photo URL
    const cleanProfilePhotoUrl = (url?: string | null) => {
        if (!url) return undefined
        if (url.startsWith("http")) return url

        try {
            const apiOrigin = new URL(API_URL).origin
            return `${apiOrigin}${url}`
        } catch {
            return url
        }
    }

    return (
        <div className="container max-w-4xl py-8 px-4">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8 relative">
                <div className="relative group">
                    <Avatar className="h-32 w-32 ring-4 ring-background shadow-xl">
                        <AvatarImage src={cleanProfilePhotoUrl(profile?.profile_photo_url) || cleanProfilePhotoUrl(user?.avatar_url)} className="object-cover" />
                        <AvatarFallback className="text-4xl">{fullName?.charAt(0) || "U"}</AvatarFallback>
                    </Avatar>
                    {isEditing && (
                        <div
                            onClick={handleAvatarClick}
                            className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                        >
                            {updateAvatarMutation.isPending ? (
                                <Loader2 className="h-8 w-8 text-white animate-spin" />
                            ) : (
                                <Camera className="h-8 w-8 text-white" />
                            )}
                        </div>
                    )}
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                </div>

                <div className="flex-1 text-center md:text-left space-y-2">
                    <div className="flex items-center justify-center md:justify-start gap-3">
                        <h1 className="text-3xl font-bold">{fullName || "Pengguna"}</h1>
                        {user?.role === "superadmin" && (
                            <Badge variant="destructive">
                                <Shield className="h-3 w-3 mr-1" />
                                Super Admin
                            </Badge>
                        )}
                    </div>
                    <p className="text-muted-foreground">{user?.email}</p>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto md:mx-0">
                        {bio || "Belum ada bio."}
                    </p>
                </div>

                <div className="absolute top-0 right-0 hidden md:block">
                    {!isEditing ? (
                        <Button onClick={() => setIsEditing(true)} variant="outline">
                            <Edit2 className="h-4 w-4 mr-2" />
                            Edit Profil
                        </Button>
                    ) : (
                        <div className="flex gap-2">
                            <Button onClick={handleCancel} variant="ghost" size="sm">
                                <X className="h-4 w-4 mr-1" />
                                Batal
                            </Button>
                            <Button onClick={handleSave} disabled={isSaving} size="sm">
                                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4 mr-1" />}
                                Simpan
                            </Button>
                        </div>
                    )}
                </div>
                {/* Mobile Edit Button */}
                <div className="w-full md:hidden flex justify-center mt-4">
                    {!isEditing ? (
                        <Button onClick={() => setIsEditing(true)} variant="outline" className="w-full">
                            <Edit2 className="h-4 w-4 mr-2" />
                            Edit Profil
                        </Button>
                    ) : (
                        <div className="flex gap-2 w-full">
                            <Button onClick={handleCancel} variant="ghost" className="flex-1">Batal</Button>
                            <Button onClick={handleSave} disabled={isSaving} className="flex-1">Simpan</Button>
                        </div>
                    )}
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full max-w-md grid-cols-4">
                    <TabsTrigger value="profile">Profil</TabsTrigger>
                    <TabsTrigger value="account">Akun</TabsTrigger>
                    <TabsTrigger value="notifications">Notifikasi</TabsTrigger>
                    <TabsTrigger value="appearance">Tampilan</TabsTrigger>
                </TabsList>

                {/* Profile Tab */}
                <TabsContent value="profile" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Informasi Pribadi
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>Nama Lengkap</Label>
                                    {isEditing ? (
                                        <Input
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            placeholder="Nama lengkap"
                                        />
                                    ) : (
                                        <div className="p-2 bg-muted/30 rounded-md text-sm">{displayValue(fullName)}</div>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label>Bio</Label>
                                    {isEditing ? (
                                        <Textarea
                                            value={bio}
                                            onChange={(e) => setBio(e.target.value)}
                                            placeholder="Ceritakan tentang dirimu..."
                                            rows={2}
                                        />
                                    ) : (
                                        <div className="p-2 bg-muted/30 rounded-md text-sm min-h-[60px]">{displayValue(bio)}</div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <GraduationCap className="h-5 w-5" />
                                Informasi Akademik
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>NIM</Label>
                                    {isEditing ? (
                                        <Input
                                            value={nim}
                                            onChange={(e) => setNim(e.target.value)}
                                            placeholder="NIM"
                                        />
                                    ) : (
                                        <div className="p-2 bg-muted/30 rounded-md text-sm">{displayValue(nim)}</div>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label>Tahun Masuk</Label>
                                    {isEditing ? (
                                        <Input
                                            type="number"
                                            value={entryYear}
                                            onChange={(e) => setEntryYear(e.target.value)}
                                            placeholder="Tahun Masuk"
                                        />
                                    ) : (
                                        <div className="p-2 bg-muted/30 rounded-md text-sm">{displayValue(entryYear)}</div>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label>Fakultas</Label>
                                    {isEditing ? (
                                        <Input
                                            value={faculty}
                                            onChange={(e) => setFaculty(e.target.value)}
                                            placeholder="Fakultas"
                                        />
                                    ) : (
                                        <div className="p-2 bg-muted/30 rounded-md text-sm">{displayValue(faculty)}</div>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label>Program Studi</Label>
                                    {isEditing ? (
                                        <Input
                                            value={major}
                                            onChange={(e) => setMajor(e.target.value)}
                                            placeholder="Program Studi"
                                        />
                                    ) : (
                                        <div className="p-2 bg-muted/30 rounded-md text-sm">{displayValue(major)}</div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Account Tab */}
                <TabsContent value="account" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Mail className="h-5 w-5" />
                                Email & Keamanan
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                                <div>
                                    <p className="font-medium">Email</p>
                                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                                </div>
                                <Badge variant="outline">Terverifikasi</Badge>
                            </div>
                            <div className="flex items-start justify-between p-4 rounded-lg bg-muted/50">
                                <div className="flex items-start gap-3 flex-1">
                                    <Key className="h-5 w-5 text-muted-foreground mt-1" />
                                    <div className="flex-1 space-y-3">
                                        <p className="font-medium">Password</p>
                                        <p className="text-sm text-muted-foreground">Ubah password akun secara berkala untuk keamanan.</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm" asChild>
                                    <a href="/auth/change-password">Ubah</a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-destructive/50">
                        <CardHeader>
                            <CardTitle className="text-destructive">Hapus Akun</CardTitle>
                            <CardDescription>
                                Aksi ini tidak dapat dibatalkan. Semua data Anda akan dihapus.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button variant="destructive">Hapus Akun Saya</Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Notifications Tab */}
                <TabsContent value="notifications" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Bell className="h-5 w-5" />
                                Preferensi Notifikasi
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-center py-8">
                                Pengaturan notifikasi akan segera tersedia.
                            </p>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Appearance Tab */}
                <TabsContent value="appearance" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Palette className="h-5 w-5" />
                                Tema & Tampilan
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-center py-8">
                                Pengaturan tampilan akan segera tersedia.
                            </p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
