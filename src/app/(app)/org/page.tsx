"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Building2, ArrowRight, Search, Loader2 } from "lucide-react"
import Link from "next/link"

export default function OrgIndexPage() {
    const router = useRouter()

    // Optionally redirect to explore after a delay
    useEffect(() => {
        const timer = setTimeout(() => {
            router.push("/explore")
        }, 5000) // Redirect after 5 seconds
        return () => clearTimeout(timer)
    }, [router])

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-background">
            <Card className="max-w-md w-full text-center">
                <CardContent className="pt-12 pb-8 px-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Building2 className="w-8 h-8 text-primary" />
                    </div>

                    <h1 className="text-2xl font-bold mb-3">Pilih Organisasi</h1>
                    <p className="text-muted-foreground mb-6">
                        Anda perlu memilih organisasi terlebih dahulu untuk melihat halaman ini.
                    </p>

                    <div className="space-y-3">
                        <Button className="w-full" asChild>
                            <Link href="/explore">
                                <Search className="h-4 w-4 mr-2" />
                                Eksplor Organisasi
                            </Link>
                        </Button>
                        <Button variant="outline" className="w-full" asChild>
                            <Link href="/dashboard">
                                <ArrowRight className="h-4 w-4 mr-2" />
                                Ke Dashboard
                            </Link>
                        </Button>
                    </div>

                    <p className="text-xs text-muted-foreground mt-6 flex items-center justify-center gap-2">
                        <Loader2 className="h-3 w-3 animate-spin" />
                        Mengalihkan ke halaman Eksplor dalam 5 detik...
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
