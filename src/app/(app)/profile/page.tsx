"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Textarea } from "@/components/shared/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Badge } from "@/components/shared/ui/badge"
import { useMe, useMyProfile } from "@/data/queries"
import { dataProvider } from "@/data/provider"
import {
    User, Mail, Phone, Camera, GraduationCap, Calendar, Building2,
    Loader2, Save, Shield, Key, Bell, Palette
} from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
    const { data: user, isLoading: userLoading } = useMe()
    const { data: profile, isLoading: profileLoading } = useMyProfile()

    const [fullName, setFullName] = useState("")
    const [nim, setNim] = useState("")
    const [faculty, setFaculty] = useState("")
    const [major, setMajor] = useState("")
    const [entryYear, setEntryYear] = useState("")
    const [bio, setBio] = useState("")
    const [avatarUrl, setAvatarUrl] = useState("")
    const [isSaving, setIsSaving] = useState(false)
    const [activeTab, setActiveTab] = useState("profile")

    useEffect(() => {
        if (profile) {
            setFullName(profile.full_name || "")
            setNim(profile.nim || "")
            setFaculty(profile.faculty || "")
            setMajor(profile.major || "")
            setEntryYear(profile.entry_year?.toString() || "")
            setBio(profile.bio || "")
            setAvatarUrl(profile.profile_photo_url || "")
        } else if (user) {
            setFullName(user.full_name || "")
            setAvatarUrl(user.avatar_url || "")
        }
    }, [profile, user])

    const handleSave = async () => {
        setIsSaving(true)
        try {
            await dataProvider.me.updateProfile({
                full_name: fullName,
                nim,
                faculty,
                major,
                entry_year: entryYear ? parseInt(entryYear) : undefined,
                bio,
                profile_photo_url: avatarUrl,
            })
            alert("Profil berhasil disimpan!")
        } catch (error) {
            console.error("Failed to save:", error)
            alert("Gagal menyimpan profil")
        } finally {
            setIsSaving(false)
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

    return (
        <div className="container max-w-4xl py-8 px-4">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
                <div className="relative">
                    <Avatar className="h-24 w-24 ring-4 ring-background shadow-xl">
                        <AvatarImage src={avatarUrl} />
                        <AvatarFallback className="text-2xl">{fullName?.charAt(0) || "U"}</AvatarFallback>
                    </Avatar>
                    <Button
                        size="icon"
                        variant="secondary"
                        className="absolute bottom-0 right-0 rounded-full h-8 w-8"
                    >
                        <Camera className="h-4 w-4" />
                    </Button>
                </div>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold">{fullName || "Pengguna"}</h1>
                    <p className="text-muted-foreground">{user?.email}</p>
                    <div className="flex items-center gap-2 mt-2">
                        {user?.role === "superadmin" && (
                            <Badge variant="destructive">
                                <Shield className="h-3 w-3 mr-1" />
                                Super Admin
                            </Badge>
                        )}
                        {nim && (
                            <Badge variant="secondary">
                                <GraduationCap className="h-3 w-3 mr-1" />
                                {nim}
                            </Badge>
                        )}
                    </div>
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
                                    <Label htmlFor="fullName">Nama Lengkap</Label>
                                    <Input
                                        id="fullName"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder="Nama lengkap"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="avatarUrl">URL Foto Profil</Label>
                                    <Input
                                        id="avatarUrl"
                                        type="url"
                                        value={avatarUrl}
                                        onChange={(e) => setAvatarUrl(e.target.value)}
                                        placeholder="https://..."
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="bio">Bio</Label>
                                <Textarea
                                    id="bio"
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    placeholder="Ceritakan tentang dirimu..."
                                    rows={3}
                                />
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
                                    <Label htmlFor="nim">NIM</Label>
                                    <Input
                                        id="nim"
                                        value={nim}
                                        onChange={(e) => setNim(e.target.value)}
                                        placeholder="1234567890"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="entryYear">Tahun Masuk</Label>
                                    <Input
                                        id="entryYear"
                                        type="number"
                                        min="2000"
                                        max="2030"
                                        value={entryYear}
                                        onChange={(e) => setEntryYear(e.target.value)}
                                        placeholder="2023"
                                    />
                                </div>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="faculty">Fakultas</Label>
                                    <Input
                                        id="faculty"
                                        value={faculty}
                                        onChange={(e) => setFaculty(e.target.value)}
                                        placeholder="Fakultas Teknik"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="major">Program Studi</Label>
                                    <Input
                                        id="major"
                                        value={major}
                                        onChange={(e) => setMajor(e.target.value)}
                                        placeholder="Teknik Informatika"
                                    />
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
                            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                                <div className="flex items-center gap-3">
                                    <Key className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Password</p>
                                        <p className="text-sm text-muted-foreground">Ubah password akun</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">Ubah</Button>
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

            {/* Save Button */}
            <div className="flex justify-end mt-8">
                <Button onClick={handleSave} disabled={isSaving} size="lg">
                    {isSaving ? (
                        <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Menyimpan...
                        </>
                    ) : (
                        <>
                            <Save className="h-4 w-4 mr-2" />
                            Simpan Profil
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}
