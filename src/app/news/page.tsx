"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { TopNav } from "@/components/layout/TopNav"
import { Newspaper, Calendar, ChevronRight, Search } from "lucide-react"
import { Input } from "@/components/shared/ui/input"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"

// Mock news data (will be replaced with real API)
const mockNews = [
    {
        id: "news-1",
        title: "HIMTI Raih Juara 1 Hackathon Nasional 2026",
        excerpt: "Tim dari HIMTI berhasil meraih juara pertama dalam kompetisi hackathon tingkat nasional dengan tema Smart Campus.",
        author: "Admin HIMTI",
        org_name: "HIMTI",
        org_slug: "himti",
        cover_url: null,
        created_at: new Date().toISOString(),
        category: "Prestasi",
    },
    {
        id: "news-2",
        title: "Pembukaan Pendaftaran Anggota BEM Periode 2026/2027",
        excerpt: "BEM Fakultas Teknik membuka kesempatan bagi mahasiswa untuk bergabung sebagai pengurus periode baru.",
        author: "BEM FT",
        org_name: "BEM Fakultas",
        org_slug: "bem",
        cover_url: null,
        created_at: new Date(Date.now() - 86400000).toISOString(),
        category: "Pengumuman",
    },
    {
        id: "news-3",
        title: "UKM Musik Gelar Konser Amal untuk Korban Bencana",
        excerpt: "Konser amal akan digelar pada akhir bulan ini untuk mengumpulkan donasi bagi korban bencana.",
        author: "UKM Musik",
        org_name: "UKM Musik",
        org_slug: "ukm-musik",
        cover_url: null,
        created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
        category: "Event",
    },
]

export default function GlobalNewsPage() {
    return (
        <div className="min-h-screen bg-muted/20">
            <TopNav />

            {/* Hero */}
            <div className="bg-gradient-to-br from-primary/5 via-background to-background py-12 border-b">
                <div className="container px-4">
                    <div className="max-w-2xl">
                        <h1 className="text-3xl font-bold mb-4">Berita Kampus</h1>
                        <p className="text-muted-foreground mb-6">
                            Ikuti berita terbaru dari berbagai organisasi kemahasiswaan di kampus.
                        </p>
                        <div className="relative max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Cari berita..."
                                className="pl-10 h-11 rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* News List */}
            <div className="container px-4 py-8">
                {mockNews.length === 0 ? (
                    <Card className="p-12 text-center">
                        <Newspaper className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Belum Ada Berita</h3>
                        <p className="text-muted-foreground mb-6">
                            Belum ada berita yang dipublikasikan saat ini.
                        </p>
                        <Button asChild>
                            <Link href="/explore">Eksplor Organisasi</Link>
                        </Button>
                    </Card>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockNews.map(news => (
                            <Card key={news.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                                {/* Cover Image Placeholder */}
                                <div className="h-40 bg-gradient-to-br from-primary/20 to-purple-500/20 relative">
                                    <Badge className="absolute top-3 left-3">{news.category}</Badge>
                                </div>

                                <CardContent className="p-5">
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                                        <Link href={`/org/${news.org_slug}`} className="hover:text-primary">
                                            {news.org_name}
                                        </Link>
                                        <span>•</span>
                                        <span>{format(new Date(news.created_at), "dd MMM yyyy", { locale: idLocale })}</span>
                                    </div>

                                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                                        {news.title}
                                    </h3>

                                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                                        {news.excerpt}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-muted-foreground">
                                            Oleh {news.author}
                                        </span>
                                        <Button variant="ghost" size="sm" asChild>
                                            <Link href={`/news/${news.id}`}>
                                                Baca
                                                <ChevronRight className="h-4 w-4 ml-1" />
                                            </Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
