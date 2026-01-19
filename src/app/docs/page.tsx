import Link from "next/link"
import { Button } from "@/components/shared/ui/button"
import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { FileText, Book, Code, Zap, ArrowRight } from "lucide-react"

export default function DocsPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container px-4 py-16">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                                <FileText className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-4xl font-bold mb-4">Dokumentasi</h1>
                            <p className="text-lg text-muted-foreground">
                                Pelajari cara menggunakan SIMAORKA dengan dokumentasi lengkap kami.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 mb-12">
                            <Link href="/guide" className="group p-6 rounded-xl border bg-card hover:shadow-lg transition-all">
                                <Book className="w-8 h-8 text-primary mb-4" />
                                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                                    Panduan Pengguna
                                </h3>
                                <p className="text-muted-foreground">
                                    Langkah-langkah lengkap untuk memulai menggunakan platform.
                                </p>
                            </Link>

                            <Link href="#api" className="group p-6 rounded-xl border bg-card hover:shadow-lg transition-all">
                                <Code className="w-8 h-8 text-emerald-500 mb-4" />
                                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                                    API Reference
                                </h3>
                                <p className="text-muted-foreground">
                                    Dokumentasi API untuk integrasi dengan sistem lain.
                                </p>
                            </Link>

                            <Link href="#features" className="group p-6 rounded-xl border bg-card hover:shadow-lg transition-all">
                                <Zap className="w-8 h-8 text-amber-500 mb-4" />
                                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                                    Fitur Lengkap
                                </h3>
                                <p className="text-muted-foreground">
                                    Eksplorasi semua fitur yang tersedia di SIMAORKA.
                                </p>
                            </Link>

                            <Link href="/blog" className="group p-6 rounded-xl border bg-card hover:shadow-lg transition-all">
                                <FileText className="w-8 h-8 text-purple-500 mb-4" />
                                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                                    Blog & Tutorial
                                </h3>
                                <p className="text-muted-foreground">
                                    Artikel dan tutorial untuk meningkatkan produktivitas.
                                </p>
                            </Link>
                        </div>

                        <div className="text-center">
                            <Button asChild size="lg">
                                <Link href="/guide">
                                    Mulai Belajar
                                    <ArrowRight className="ml-2 w-4 h-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
