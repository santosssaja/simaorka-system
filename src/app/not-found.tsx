"use client"

import Link from "next/link"
import { Button } from "@/components/shared/ui/button"
import { FileQuestion, Home, LayoutDashboard } from "lucide-react"

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground text-center p-4">
            <div className="bg-muted/30 p-8 rounded-full mb-6 animate-pulse">
                <FileQuestion className="h-20 w-20 text-muted-foreground" />
            </div>

            <h2 className="text-4xl font-bold mb-3 tracking-tight">Halaman Tidak Ditemukan</h2>
            <p className="text-muted-foreground mb-10 text-lg max-w-md">
                Maaf, kami tidak dapat menemukan halaman yang Anda cari. Mungkin halaman tersebut telah dipindahkan atau dihapus.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild variant="default" size="lg" className="gap-2">
                    <Link href="/">
                        <Home className="w-4 h-4" />
                        Ke Beranda
                    </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="gap-2">
                    <Link href="/dashboard">
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                    </Link>
                </Button>
            </div>

            <div className="mt-12 text-sm text-muted-foreground">
                <p>Kode Error: 404</p>
            </div>
        </div>
    )
}
