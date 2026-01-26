"use client"

import type React from "react"
import { useState, Suspense } from "react"
import { Button } from "@/components/shared/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { useToast } from "@/components/shared/ui/use-toast"
import { useChangePassword } from "@/data/queries"
import { Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

function ChangePasswordForm() {
    const [oldPassword, setOldPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const changePasswordMutation = useChangePassword()
    const { toast } = useToast()
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!newPassword || !confirmPassword || !oldPassword) {
            toast({
                variant: "destructive",
                title: "Validasi Gagal",
                description: "Mohon lengkapi semua field password.",
            })
            return
        }

        if (newPassword !== confirmPassword) {
            toast({
                variant: "destructive",
                title: "Validasi Gagal",
                description: "Password baru dan konfirmasi tidak cocok.",
            })
            return
        }

        setIsLoading(true)

        try {
            await changePasswordMutation.mutateAsync({
                old_password: oldPassword,
                new_password: newPassword,
            })
            toast({
                title: "Berhasil",
                description: "Password berhasil diubah!",
            })
            // Redirect back to profile after success
            setTimeout(() => {
                router.push("/profile")
            }, 1000)
        } catch (error: any) {
            console.error("Failed to change password:", error)
            toast({
                variant: "destructive",
                title: "Gagal Mengubah Password",
                description: error.message || "Terjadi kesalahan saat mengubah password.",
            })
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm login-card animate-fade-in">
                <div className="flex flex-col gap-6">
                    <Card>
                        <CardHeader>
                            <Link href="/profile" className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-2">
                                <ArrowLeft className="mr-1 h-3 w-3" />
                                Kembali ke Profil
                            </Link>
                            <CardTitle className="text-2xl">Ubah Password</CardTitle>
                            <CardDescription>
                                Masukkan password lama dan baru untuk mengubah password akun Anda.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit}>
                                <div className="flex flex-col gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="old-password">Password Lama</Label>
                                        <Input
                                            id="old-password"
                                            type="password"
                                            value={oldPassword}
                                            onChange={(e) => setOldPassword(e.target.value)}
                                            required
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="new-password">Password Baru</Label>
                                        <Input
                                            id="new-password"
                                            type="password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            required
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="confirm-password">Konfirmasi Password Baru</Label>
                                        <Input
                                            id="confirm-password"
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <Button type="submit" className="w-full mt-2" disabled={isLoading || changePasswordMutation.isPending}>
                                        {(isLoading || changePasswordMutation.isPending) ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Menyimpan...
                                            </>
                                        ) : (
                                            "Ubah Password"
                                        )}
                                    </Button>

                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default function ChangePasswordPage() {
    return (
        <Suspense>
            <ChangePasswordForm />
        </Suspense>
    )
}
