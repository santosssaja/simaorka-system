"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { dataProvider } from "@/data/provider"
import { useToast } from "@/components/shared/ui/use-toast"
import { Loader2 } from "lucide-react"

export default function GoogleCallbackPage() {
    const router = useRouter()
    const { toast } = useToast()
    const [status, setStatus] = useState("Memproses login...")

    useEffect(() => {
        const handleCallback = async () => {
            // Check for hash params (id_token)
            const hash = window.location.hash
            if (!hash) {
                // If no hash, maybe search params?
                const search = window.location.search
                if (!search) {
                    setStatus("Token tidak ditemukan.")
                    setTimeout(() => router.push("/auth/login"), 2000)
                    return
                }
                // Handle search params if backend uses ?code= or similar
                // But user specifically asked for hash #id_token
                return
            }

            const params = new URLSearchParams(hash.substring(1))
            const idToken = params.get("id_token")
            const error = params.get("error")

            if (error) {
                toast({ title: "Login Gagal", description: error, variant: "destructive" })
                router.push("/auth/login")
                return
            }

            if (idToken) {
                try {
                    setStatus("Verifikasi token...")
                    // Capture response
                    console.log("[Callback] Exchanging ID Token...")
                    const res = await dataProvider.auth.loginGoogle(idToken)

                    console.log("[Callback] Login successful", res)

                    if (res) {
                        console.log("[Callback] Tokens in storage:", {
                            access: localStorage.getItem("simaorka_access_token"),
                            refresh: localStorage.getItem("simaorka_refresh_token")
                        })
                    }

                    toast({ title: "Login Berhasil", description: "Selamat datang kembali!" })

                    // Wait a moment to ensure storage persistence
                    setTimeout(() => {
                        window.location.href = "/dashboard"
                    }, 500)
                } catch (err: any) {
                    console.error("Callback Error:", err)
                    toast({ title: "Login Gagal", description: err.message || "Gagal memproses token", variant: "destructive" })
                    router.push("/auth/login")
                }
            }
        }

        handleCallback()
    }, [router, toast])

    return (
        <div className="flex h-screen w-full items-center justify-center bg-gray-50 flex-col gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">{status}</p>
        </div>
    )
}
