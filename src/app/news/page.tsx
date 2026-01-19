"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Input } from "@/components/shared/ui/input"
import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { useGlobalNews } from "@/data/queries"
import { FileText, Calendar, Loader2, ArrowRight, Search } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { NewsPost } from "@/data/provider/types"
import { useState } from "react"

export default function GlobalNewsPage() {
    const { data: news = [], isLoading } = useGlobalNews()
    const [searchQuery, setSearchQuery] = useState("")

    const sortedNews = [...news]
        .filter((n: NewsPost) =>
            n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            n.summary?.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container px-4 py-8">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <h1 className="text-3xl md:text-4xl font-bold mb-3">Berita & Artikel</h1>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Berita terbaru dari seluruh organisasi kampus
                        </p>
                    </div>

                    {/* Search */}
                    <div className="flex justify-center mb-8">
                        <div className="relative w-full max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Cari berita..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* News Grid */}
                    {isLoading ? (
                        <div className="flex justify-center py-12">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : sortedNews.length === 0 ? (
                        <Card className="p-12 text-center max-w-md mx-auto">
                            <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">Tidak Ada Berita</h3>
                            <p className="text-muted-foreground">
                                {searchQuery ? "Tidak ditemukan berita dengan kata kunci tersebut." : "Belum ada berita yang dipublikasikan."}
                            </p>
                        </Card>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {sortedNews.map((post: NewsPost) => (
                                <Card
                                    key={post.id}
                                    className="overflow-hidden hover:shadow-lg transition-shadow group"
                                >
                                    {/* Cover Image */}
                                    {post.cover_image_url ? (
                                        <div className="aspect-video w-full overflow-hidden bg-muted">
                                            <img
                                                src={post.cover_image_url}
                                                alt={post.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                    ) : (
                                        <div className="aspect-video w-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                                            <FileText className="h-12 w-12 text-primary/30" />
                                        </div>
                                    )}
                                    <CardContent className="p-5">
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                                            <Badge variant="outline" className="text-xs">
                                                {post.organization_id.replace("org-", "").toUpperCase()}
                                            </Badge>
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                {format(new Date(post.created_at), "dd MMM yyyy", { locale: idLocale })}
                                            </span>
                                        </div>
                                        <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                                            {post.title}
                                        </h3>
                                        {post.summary && (
                                            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                                                {post.summary}
                                            </p>
                                        )}
                                        <div className="flex items-center justify-between">
                                            {post.author_name && (
                                                <span className="text-xs text-muted-foreground">
                                                    oleh {post.author_name}
                                                </span>
                                            )}
                                            <Button variant="ghost" size="sm" asChild className="ml-auto">
                                                <Link href={`/news/${post.id}`}>
                                                    Baca
                                                    <ArrowRight className="h-4 w-4 ml-1" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    )
}
