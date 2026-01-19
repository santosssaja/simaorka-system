import Link from "next/link"
import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { PenLine, Calendar, ArrowRight } from "lucide-react"

const posts = [
    {
        title: "Cara Efektif Mengelola Organisasi Kampus di Era Digital",
        excerpt: "Tips dan trik untuk meningkatkan produktivitas organisasi dengan teknologi modern.",
        date: "15 Jan 2026",
        category: "Tips & Trik",
        readTime: "5 menit"
    },
    {
        title: "5 Fitur SIMAORKA yang Wajib Kamu Coba",
        excerpt: "Maksimalkan penggunaan platform dengan fitur-fitur unggulan ini.",
        date: "10 Jan 2026",
        category: "Tutorial",
        readTime: "3 menit"
    },
    {
        title: "Transparansi Keuangan: Kunci Kepercayaan Organisasi",
        excerpt: "Mengapa transparansi keuangan penting dan cara mencapainya.",
        date: "5 Jan 2026",
        category: "Artikel",
        readTime: "7 menit"
    },
    {
        title: "Membangun Tim yang Solid dalam Organisasi Kampus",
        excerpt: "Strategi untuk menciptakan kolaborasi yang efektif di organisasi.",
        date: "1 Jan 2026",
        category: "Artikel",
        readTime: "6 menit"
    }
]

export default function BlogPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container px-4 py-16">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                                <PenLine className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-4xl font-bold mb-4">Blog SIMAORKA</h1>
                            <p className="text-lg text-muted-foreground">
                                Artikel, tips, dan tutorial untuk organisasi kampus.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {posts.map((post, i) => (
                                <Link
                                    key={i}
                                    href="#"
                                    className="block p-6 rounded-xl border bg-card hover:shadow-lg transition-all group"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
                                                <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                                                    {post.category}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" />
                                                    {post.date}
                                                </span>
                                                <span>{post.readTime}</span>
                                            </div>
                                            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                                                {post.title}
                                            </h3>
                                            <p className="text-muted-foreground">{post.excerpt}</p>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-2" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
