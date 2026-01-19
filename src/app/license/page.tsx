import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { Scale } from "lucide-react"

export default function LicensePage() {
    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container px-4 py-16">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                                <Scale className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-4xl font-bold mb-4">Lisensi</h1>
                            <p className="text-muted-foreground">Informasi lisensi dan atribusi</p>
                        </div>

                        <div className="prose prose-neutral dark:prose-invert max-w-none">
                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">Lisensi Platform</h2>
                                <p className="text-muted-foreground mb-4">
                                    SIMAORKA adalah platform proprietary yang dikembangkan untuk tujuan pendidikan.
                                    Semua hak cipta dilindungi undang-undang.
                                </p>
                                <div className="p-4 rounded-lg bg-muted/50 border">
                                    <p className="text-sm font-mono text-muted-foreground">
                                        © 2026 SIMAORKA. All Rights Reserved.
                                    </p>
                                </div>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">Teknologi yang Digunakan</h2>
                                <p className="text-muted-foreground mb-4">
                                    Platform ini dibangun menggunakan teknologi open-source berikut:
                                </p>
                                <ul className="space-y-3">
                                    <li className="p-4 rounded-lg bg-muted/50 border">
                                        <p className="font-medium">Next.js</p>
                                        <p className="text-sm text-muted-foreground">MIT License - Vercel Inc.</p>
                                    </li>
                                    <li className="p-4 rounded-lg bg-muted/50 border">
                                        <p className="font-medium">React</p>
                                        <p className="text-sm text-muted-foreground">MIT License - Meta Platforms, Inc.</p>
                                    </li>
                                    <li className="p-4 rounded-lg bg-muted/50 border">
                                        <p className="font-medium">Tailwind CSS</p>
                                        <p className="text-sm text-muted-foreground">MIT License - Tailwind Labs, Inc.</p>
                                    </li>
                                    <li className="p-4 rounded-lg bg-muted/50 border">
                                        <p className="font-medium">Framer Motion</p>
                                        <p className="text-sm text-muted-foreground">MIT License - Framer B.V.</p>
                                    </li>
                                    <li className="p-4 rounded-lg bg-muted/50 border">
                                        <p className="font-medium">Lucide Icons</p>
                                        <p className="text-sm text-muted-foreground">ISC License - Lucide Contributors</p>
                                    </li>
                                    <li className="p-4 rounded-lg bg-muted/50 border">
                                        <p className="font-medium">shadcn/ui</p>
                                        <p className="text-sm text-muted-foreground">MIT License - shadcn</p>
                                    </li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-semibold mb-4">Atribusi</h2>
                                <p className="text-muted-foreground">
                                    Kami berterima kasih kepada komunitas open-source yang telah membuat teknologi-teknologi
                                    ini tersedia untuk pengembangan platform ini.
                                </p>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
