import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { FileText } from "lucide-react"

export default function TermsPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container px-4 py-16">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                                <FileText className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-4xl font-bold mb-4">Syarat & Ketentuan</h1>
                            <p className="text-muted-foreground">Terakhir diperbarui: 1 Januari 2026</p>
                        </div>

                        <div className="prose prose-neutral dark:prose-invert max-w-none">
                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">1. Penerimaan Ketentuan</h2>
                                <p className="text-muted-foreground">
                                    Dengan mengakses dan menggunakan SIMAORKA, Anda menyetujui untuk terikat oleh syarat dan ketentuan ini. Jika Anda tidak setuju dengan bagian apapun dari ketentuan ini, Anda tidak diperkenankan menggunakan layanan kami.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">2. Penggunaan Layanan</h2>
                                <p className="text-muted-foreground mb-4">
                                    Pengguna setuju untuk:
                                </p>
                                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                    <li>Menggunakan layanan hanya untuk tujuan yang sah</li>
                                    <li>Tidak menyalahgunakan fitur platform</li>
                                    <li>Menjaga kerahasiaan akun</li>
                                    <li>Memberikan informasi yang akurat dan benar</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">3. Akun Pengguna</h2>
                                <p className="text-muted-foreground">
                                    Anda bertanggung jawab untuk menjaga keamanan akun Anda. SIMAORKA tidak akan bertanggung jawab atas kerugian yang timbul akibat penggunaan akun oleh pihak ketiga.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">4. Konten Pengguna</h2>
                                <p className="text-muted-foreground">
                                    Pengguna bertanggung jawab atas semua konten yang diunggah. Konten yang melanggar hukum, menyinggung, atau berbahaya akan dihapus tanpa pemberitahuan sebelumnya.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">5. Pembatasan Tanggung Jawab</h2>
                                <p className="text-muted-foreground">
                                    SIMAORKA tidak bertanggung jawab atas kerusakan langsung, tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan layanan.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-semibold mb-4">6. Perubahan Ketentuan</h2>
                                <p className="text-muted-foreground">
                                    Kami berhak mengubah syarat dan ketentuan ini kapan saja. Perubahan akan diberitahukan melalui platform. Penggunaan berkelanjutan setelah perubahan berarti Anda menerima ketentuan yang diperbarui.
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
