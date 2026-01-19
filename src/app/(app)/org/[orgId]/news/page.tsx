"use client"

import { use } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { useNews } from "@/data/queries"
import { FileText, Plus, Calendar, Loader2, ArrowRight } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { NewsPost } from "@/data/provider/types"

export default function NewsPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: news = [], isLoading } = useNews(orgId)

    const sortedNews = [...news].sort((a, b) => {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Berita"
                description="Berita dan artikel dari organisasi"
                actions={
                    <Button asChild>
                        <Link href={`/org/${orgId}/news/create`}>
                            <Plus className="h-4 w-4 mr-2" />
                            Tulis Berita
                        </Link>
                    </Button>
                }
            />

            {/* News List */}
            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : sortedNews.length === 0 ? (
                <Card className="p-12 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Belum Ada Berita</h3>
                    <p className="text-muted-foreground mb-4">
                        Tulis berita pertama untuk organisasi ini.
                    </p>
                    <Button asChild>
                        <Link href={`/org/${orgId}/news/create`}>
                            <Plus className="h-4 w-4 mr-2" />
                            Tulis Berita
                        </Link>
                    </Button>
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
                                        {post.status === "published" ? "Dipublikasikan" : "Draft"}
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
                                        <Link href={`/org/${orgId}/news/${post.id}`}>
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
    )
}
