"use client"

import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/shared/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { TopNav } from "@/components/layout/TopNav"
import { Chrome, Loader2 } from "lucide-react"

export default function LoginPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
            <LoginContent />
        </Suspense>
    )
}

function LoginContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const nextUrl = searchParams.get("next") || "/dashboard"
    const [isLoading, setIsLoading] = useState(false)

    const handleGoogleLogin = async () => {
        setIsLoading(true)
        // Simulate login delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        // In real app, this would trigger OAuth flow
        router.push(nextUrl)
    }

    return (
        <div className="min-h-screen bg-muted/20">
            <TopNav />

            <div className="container flex items-center justify-center min-h-[calc(100vh-64px)] py-8">
                <Card className="w-full max-w-md">
                    <CardHeader className="text-center space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                            <span className="text-white font-bold text-2xl">S</span>
                        </div>
                        <div>
                            <CardTitle className="text-2xl">Masuk ke SIMAORKA</CardTitle>
                            <CardDescription className="mt-2">
                                Gunakan akun Google universitas untuk masuk
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Button
                            className="w-full h-12 text-base"
                            onClick={handleGoogleLogin}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                            ) : (
                                <Chrome className="h-5 w-5 mr-2" />
                            )}
                            Masuk dengan Google
                        </Button>

                        <div className="text-center text-sm text-muted-foreground">
                            <p>
                                Dengan masuk, kamu menyetujui{" "}
                                <Link href="/terms" className="text-primary hover:underline">
                                    Syarat & Ketentuan
                                </Link>{" "}
                                dan{" "}
                                <Link href="/privacy" className="text-primary hover:underline">
                                    Kebijakan Privasi
                                </Link>
                            </p>
                        </div>

                        <div className="bg-muted/50 rounded-lg p-4 text-sm">
                            <p className="font-medium mb-2">Catatan:</p>
                            <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                <li>Gunakan email universitas (@univ.ac.id)</li>
                                <li>Profil akan diminta setelah login pertama</li>
                                <li>Hubungi admin jika ada masalah akses</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
