import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Eye, MessageSquare, Plus, Search } from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"

// Mock data
const newsArticles = [
  {
    id: "1",
    title: "UKM Robotika Raih Juara 1 Kompetisi Nasional",
    slug: "ukm-robotika-juara-kompetisi-nasional",
    excerpt:
      "Tim UKM Robotika berhasil meraih juara pertama dalam Kompetisi Robot Indonesia 2024 yang diselenggarakan di Jakarta.",
    content: "",
    image: "/placeholder.svg?key=news1",
    organization: "UKM Robotika",
    author: "Ahmad Fauzi",
    authorRole: "Divisi Media",
    date: "2024-11-20",
    category: "Prestasi",
    views: 1245,
    comments: 23,
  },
  {
    id: "2",
    title: "Workshop UI/UX Design Sukses Diselenggarakan",
    slug: "workshop-uiux-design-sukses",
    excerpt: "HIMATIKA mengadakan workshop UI/UX Design yang diikuti oleh 150 peserta dari berbagai fakultas.",
    content: "",
    image: "/placeholder.svg?key=news2",
    organization: "HIMATIKA",
    author: "Siti Rahmawati",
    authorRole: "Divisi Media",
    date: "2024-11-18",
    category: "Acara",
    views: 892,
    comments: 15,
  },
  {
    id: "3",
    title: "BEM Luncurkan Program Peduli Lingkungan",
    slug: "bem-program-peduli-lingkungan",
    excerpt: "BEM Fakultas meluncurkan program peduli lingkungan dengan kegiatan penanaman 1000 pohon di area kampus.",
    content: "",
    image: "/placeholder.svg?key=news3",
    organization: "BEM Fakultas",
    author: "Budi Santoso",
    authorRole: "Divisi Media",
    date: "2024-11-15",
    category: "Program",
    views: 2341,
    comments: 45,
  },
  {
    id: "4",
    title: "Pensi HIMATIKA 2024: Malam Keakraban yang Meriah",
    slug: "pensi-himatika-2024",
    excerpt: "Pentas seni tahunan HIMATIKA berlangsung meriah dengan berbagai penampilan dari mahasiswa berbakat.",
    content: "",
    image: "/placeholder.svg?key=news4",
    organization: "HIMATIKA",
    author: "Dewi Lestari",
    authorRole: "Divisi Media",
    date: "2024-11-12",
    category: "Acara",
    views: 1678,
    comments: 34,
  },
  {
    id: "5",
    title: "Kolaborasi Organisasi Kampus dalam Bakti Sosial",
    slug: "kolaborasi-bakti-sosial",
    excerpt:
      "Lima organisasi kampus berkolaborasi mengadakan bakti sosial di desa terpencil dengan memberikan bantuan pendidikan.",
    content: "",
    image: "/placeholder.svg?key=news5",
    organization: "Multiple",
    author: "Rudi Hermawan",
    authorRole: "Koordinator",
    date: "2024-11-10",
    category: "Sosial",
    views: 3456,
    comments: 67,
  },
]

export default async function NewsPage() {
  const useDummyData = process.env.USE_DUMMY_DATA === "true"

  if (!useDummyData) {
    const supabase = await createServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      redirect("/auth/login")
    }
  }

  const featuredArticle = newsArticles[0]
  const otherArticles = newsArticles.slice(1)

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Berita & Artikel</h1>
            <p className="text-muted-foreground">Informasi terkini dari organisasi kampus</p>
          </div>
          <Button asChild>
            <Link href="/news/create">
              <Plus className="mr-2 h-5 w-5" />
              Tulis Artikel
            </Link>
          </Button>
        </div>

        <Card className="p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Cari berita atau artikel..." className="pl-10" />
            </div>
            <Button variant="outline">Filter</Button>
          </div>
        </Card>

        {/* Featured Article */}
        <Card className="overflow-hidden mb-8 hover:shadow-lg transition-shadow">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="aspect-video lg:aspect-auto overflow-hidden">
              <img
                src={featuredArticle.image || "/placeholder.svg"}
                alt={featuredArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 lg:py-8">
              <Badge className="mb-3">{featuredArticle.category}</Badge>
              <h2 className="text-3xl font-bold mb-4 text-balance">
                <Link href={`/news/${featuredArticle.slug}`} className="hover:text-primary transition-colors">
                  {featuredArticle.title}
                </Link>
              </h2>
              <p className="text-muted-foreground mb-6 text-pretty leading-relaxed">{featuredArticle.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/placeholder.svg" alt={featuredArticle.author} />
                    <AvatarFallback>
                      {featuredArticle.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-medium">{featuredArticle.author}</div>
                    <div className="text-xs text-muted-foreground">
                      {featuredArticle.organization} •{" "}
                      {new Date(featuredArticle.date).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{featuredArticle.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-4 w-4" />
                    <span>{featuredArticle.comments}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Other Articles */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Artikel Terbaru</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherArticles.map((article) => (
              <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <Badge variant="secondary" className="mb-3">
                    {article.category}
                  </Badge>
                  <h3 className="text-xl font-semibold mb-2 line-clamp-2">
                    <Link href={`/news/${article.slug}`} className="hover:text-primary transition-colors">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder.svg" alt={article.author} />
                        <AvatarFallback>
                          {article.author
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-xs">
                        <div className="font-medium">{article.author}</div>
                        <div className="text-muted-foreground">{article.organization}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        <span>{article.views}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" />
                        <span>{article.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
