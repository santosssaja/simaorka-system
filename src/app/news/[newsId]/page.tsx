"use client"

import { use } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Separator } from "@/components/shared/ui/separator"
import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { dataProvider } from "@/data/provider"
import {
    ArrowLeft, Calendar, FileText, User, Share2, Loader2,
    Facebook, Twitter, Link2, ChevronRight, BookOpen
} from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import { useQuery } from "@tanstack/react-query"

export default function PublicNewsDetailPage({ params }: { params: Promise<{ newsId: string }> }) {
    const { newsId } = use(params)

    const { data: news = [], isLoading } = useQuery({
        queryKey: ["news", "global"],
        queryFn: () => dataProvider.public.getPublicNews(),
    })

    const article = news.find((n) => n.id === newsId)
    const relatedNews = news.filter((n) => n.id !== newsId).slice(0, 3)

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col">
                <TopNav />
                <main className="flex-1 flex justify-center items-center">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </main>
                <Footer />
            </div>
        )
    }

    if (!article) {
        return (
            <div className="min-h-screen flex flex-col">
                <TopNav />
                <main className="flex-1 flex items-center justify-center p-4">
                    <Card className="max-w-md w-full text-center p-8">
                        <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold mb-2">Berita Tidak Ditemukan</h2>
                        <p className="text-muted-foreground mb-4">
                            Berita yang Anda cari tidak ditemukan atau telah dihapus.
                        </p>
                        <Button asChild>
                            <Link href="/news">
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Kembali ke Daftar Berita
                            </Link>
                        </Button>
                    </Card>
                </main>
                <Footer />
            </div>
        )
    }

    const readingTime = Math.ceil(article.content.replace(/<[^>]*>/g, '').split(' ').length / 200)

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-muted/30 to-background">
            <TopNav />
            <main className="flex-1 pt-16">
                {/* Hero Cover Image */}
                {article.cover_image_url && (
                    <div className="relative h-[40vh] md:h-[50vh] w-full overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10" />
                        <img
                            src={article.cover_image_url}
                            alt={article.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                <article className={`container max-w-4xl px-4 mx-auto ${article.cover_image_url ? '-mt-32 relative z-20' : 'pt-8'}`}>
                    {/* Back Button */}
                    <Button variant="ghost" size="sm" className="mb-6 bg-background/80 backdrop-blur-sm" asChild>
                        <Link href="/news">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Kembali
                        </Link>
                    </Button>

                    {/* Main Card */}
                    <Card className="overflow-hidden shadow-xl border-0 bg-background/95 backdrop-blur">
                        <CardContent className="p-6 md:p-10">
                            {/* Header */}
                            <header className="mb-8">
                                <div className="flex flex-wrap items-center gap-3 mb-4">
                                    <Badge variant="default" className="rounded-full px-4">
                                        {article.organization_id.replace("org-", "").toUpperCase()}
                                    </Badge>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <BookOpen className="h-4 w-4" />
                                        <span>{readingTime} menit baca</span>
                                    </div>
                                </div>

                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                                    {article.title}
                                </h1>

                                {article.summary && (
                                    <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                                        {article.summary}
                                    </p>
                                )}

                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-y">
                                    {/* Author Info */}
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-12 w-12 ring-2 ring-background shadow">
                                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${article.author_name}`} />
                                            <AvatarFallback>{article.author_name?.charAt(0) || 'A'}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-semibold">{article.author_name || 'Anonymous'}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {format(new Date(article.created_at), "dd MMMM yyyy", { locale: idLocale })}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Share Buttons */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-muted-foreground mr-2">Bagikan:</span>
                                        <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                                            <Facebook className="h-4 w-4" />
                                        </Button>
                                        <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                                            <Twitter className="h-4 w-4" />
                                        </Button>
                                        <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                                            <Link2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </header>

                            {/* Content */}
                            <div
                                className="prose prose-lg dark:prose-invert max-w-none
                                    prose-headings:font-bold prose-headings:tracking-tight
                                    prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                                    prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                                    prose-p:leading-relaxed prose-p:text-foreground/90
                                    prose-li:marker:text-primary
                                    prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                                    prose-blockquote:border-l-primary prose-blockquote:bg-muted/50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg
                                    prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
                                    prose-img:rounded-xl prose-img:shadow-lg"
                                dangerouslySetInnerHTML={{ __html: article.content }}
                            />

                            {/* Tags or Categories could go here */}
                        </CardContent>
                    </Card>

                    {/* Related News */}
                    {relatedNews.length > 0 && (
                        <section className="mt-12 pb-16">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold">Berita Lainnya</h2>
                                <Button variant="ghost" asChild>
                                    <Link href="/news">
                                        Lihat Semua
                                        <ChevronRight className="h-4 w-4 ml-1" />
                                    </Link>
                                </Button>
                            </div>
                            <div className="grid md:grid-cols-3 gap-6">
                                {relatedNews.map((post) => (
                                    <Card key={post.id} className="overflow-hidden group hover:shadow-lg transition-all">
                                        {post.cover_image_url ? (
                                            <div className="aspect-video w-full overflow-hidden">
                                                <img
                                                    src={post.cover_image_url}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                        ) : (
                                            <div className="aspect-video w-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                                                <FileText className="h-8 w-8 text-primary/30" />
                                            </div>
                                        )}
                                        <CardContent className="p-4">
                                            <Badge variant="outline" className="mb-2 text-xs">
                                                {post.organization_id.replace("org-", "").toUpperCase()}
                                            </Badge>
                                            <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors mb-2">
                                                <Link href={`/news/${post.id}`}>
                                                    {post.title}
                                                </Link>
                                            </h3>
                                            <p className="text-xs text-muted-foreground">
                                                {format(new Date(post.created_at), "dd MMM yyyy", { locale: idLocale })}
                                            </p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </section>
                    )}
                </article>
            </main>
            <Footer />
        </div>
    )
}
