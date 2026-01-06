import { createServerClient } from "@/lib/supabase/server"
import { redirect, notFound } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Eye, MessageSquare, Share2, Bookmark, Calendar } from "lucide-react"
import Link from "next/link"

// Mock data
const articlesData = {
  "ukm-robotika-juara-kompetisi-nasional": {
    id: "1",
    title: "UKM Robotika Raih Juara 1 Kompetisi Nasional",
    slug: "ukm-robotika-juara-kompetisi-nasional",
    excerpt:
      "Tim UKM Robotika berhasil meraih juara pertama dalam Kompetisi Robot Indonesia 2024 yang diselenggarakan di Jakarta.",
    content: `
Tim UKM Robotika Universitas berhasil menorehkan prestasi membanggakan dengan meraih juara pertama dalam Kompetisi Robot Indonesia 2024. Kompetisi yang diselenggarakan di Jakarta Convention Center pada tanggal 18-20 November 2024 ini diikuti oleh 50 tim dari berbagai universitas di seluruh Indonesia.

Robot yang dikembangkan oleh tim kami, bernama "Innovator X", mampu menyelesaikan berbagai tantangan yang diberikan dengan performa yang sangat baik. Robot ini dirancang khusus untuk mengatasi berbagai rintangan dan tugas kompleks yang mensimulasikan kondisi dunia nyata.

Ketua tim, Budi Santoso, mengungkapkan bahwa persiapan untuk kompetisi ini telah dilakukan sejak 6 bulan yang lalu. "Kami menghabiskan banyak waktu untuk riset, desain, dan testing. Kemenangan ini adalah hasil kerja keras seluruh anggota tim," ujarnya.

Tim UKM Robotika terdiri dari 8 mahasiswa dari berbagai jurusan teknik yang bekerja sama dengan sangat baik. Mereka tidak hanya fokus pada aspek teknis, tetapi juga memperhatikan inovasi dan aplikasi praktis dari robot yang mereka kembangkan.

Prestasi ini diharapkan dapat memotivasi mahasiswa lain untuk terus berinovasi dan mengembangkan teknologi robotika di Indonesia. UKM Robotika juga berencana untuk mengadakan workshop dan sharing session untuk berbagi pengalaman dan pengetahuan kepada anggota baru.
    `,
    image: "/placeholder.svg?key=article1",
    organization: "UKM Robotika",
    author: "Ahmad Fauzi",
    authorRole: "Divisi Media",
    authorAvatar: "/placeholder.svg?key=author1",
    date: "2024-11-20",
    category: "Prestasi",
    views: 1245,
    comments: 23,
    tags: ["robotika", "kompetisi", "prestasi", "teknologi"],
  },
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const useDummyData = process.env.USE_DUMMY_DATA === "true"
  const { slug } = await params

  if (!useDummyData) {
    const supabase = await createServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      redirect("/auth/login")
    }
  }

  const article = articlesData[slug as keyof typeof articlesData]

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
