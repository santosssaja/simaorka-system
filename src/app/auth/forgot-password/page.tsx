"use client"

import { useState } from "react"
import { useForgotPassword } from "@/data/queries"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Label } from "@/components/shared/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Loader2, ArrowLeft, Mail, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("")
    const [isSuccess, setIsSuccess] = useState(false)
    const forgotPasswordMutation = useForgotPassword()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email) return

        try {
            await forgotPasswordMutation.mutateAsync(email)
            setIsSuccess(true)
        } catch (error) {
            // Error handling is managed by the mutation or global error handler,
            // but we can add specific UI feedback here if needed.
            console.error("Forgot password failed", error)
        }
    }

    return (
        <div className="container flex items-center justify-center min-h-[80vh] px-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold">Lupa Password</CardTitle>
                    <CardDescription>
                        Masukkan email yang terdaftar untuk menerima link reset password.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isSuccess ? (
                        <div className="flex flex-col items-center justify-center space-y-4 py-4 text-center animate-in fade-in slide-in-from-bottom-4">
                            <div className="p-3 bg-green-100 rounded-full dark:bg-green-900/30">
                                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-500" />
                            </div>
                            <h3 className="text-lg font-medium">Link Terkirim!</h3>
                            <p className="text-muted-foreground text-sm max-w-xs">
                                Kami telah mengirimkan link reset password ke <strong>{email}</strong>. Silakan cek inbox atau spam folder Anda.
                            </p>
                            <Button asChild className="mt-4 w-full" variant="outline">
                                <Link href="/auth/login">Kembali ke Login</Link>
                            </Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="nama@email.com"
                                        className="pl-9"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        disabled={forgotPasswordMutation.isPending}
                                    />
                                </div>
                            </div>
                            <div className="pt-2">
                                {forgotPasswordMutation.isError && (
                                    <div className="p-3 mb-4 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 rounded-md">
                                        Gagal mengirim link. Pastikan email benar atau coba lagi nanti.
                                    </div>
                                )}
                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={forgotPasswordMutation.isPending}
                                >
                                    {forgotPasswordMutation.isPending ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Mengirim...
                                        </>
                                    ) : (
                                        "Kirim Link Reset"
                                    )}
                                </Button>
                            </div>
                        </form>
                    )}
                </CardContent>
                {!isSuccess && (
                    <CardFooter className="flex justify-center border-t p-4">
                        <Link
                            href="/auth/login"
                            className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Kembali ke Login
                        </Link>
                    </CardFooter>
                )}
            </Card>
        </div>
    )
}
