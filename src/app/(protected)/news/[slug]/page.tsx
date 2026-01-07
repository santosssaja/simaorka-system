import { Backend } from "@/backend"
import { redirect, notFound } from "next/navigation"
import { Card } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Separator } from "@/components/shared/ui/separator"
import { Eye, MessageSquare, Share2, Bookmark, Calendar } from "lucide-react"
import Link from "next/link"

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const user = await Backend.auth.getUser()
  const { slug } = await params

  if (!user) {
    redirect("/auth/login")
  }

  const article = await Backend.news.getBySlug(slug)

  if (!article) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link href="/news" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              ← Kembali ke Berita
            </Link>
          </div>

          <Card className="overflow-hidden">
            {/* Article Header */}
            <div className="aspect-[21/9] overflow-hidden">
              <img
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 lg:p-12">
              {/* Meta Info */}
              <div className="flex items-center gap-4 mb-6 flex-wrap">
                <Badge>{article.category}</Badge>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {new Date(article.date).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  <span>{article.views} views</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MessageSquare className="h-4 w-4" />
                  <span>{article.comments} komentar</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">{article.title}</h1>

              {/* Author Info */}
              <div className="flex items-center justify-between mb-8 pb-8 border-b">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={article.authorAvatar || "/placeholder.svg"} alt={article.author} />
                    <AvatarFallback>
                      {article.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{article.author}</div>
                    <div className="text-sm text-muted-foreground">
                      {article.authorRole} • {article.organization}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="outline">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="outline">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Article Content */}
              <div className="prose prose-lg max-w-none mb-8">
                {article.content.split("\n\n").map(
                  (paragraph, index) =>
                    paragraph.trim() && (
                      <p key={index} className="text-foreground leading-relaxed mb-6">
                        {paragraph.trim()}
                      </p>
                    ),
                )}
              </div>

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap mb-8">
                  <span className="text-sm font-medium">Tags:</span>
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              <Separator className="my-8" />

              {/* Comments Section */}
              <div>
                <h2 className="text-2xl font-semibold mb-6">Komentar ({article.comments})</h2>
                <div className="space-y-6">
                  <Card className="p-6">
                    <p className="text-muted-foreground text-center py-8">Sistem komentar akan segera tersedia</p>
                  </Card>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
