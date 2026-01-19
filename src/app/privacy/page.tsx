import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { Shield } from "lucide-react"

export default function PrivacyPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container px-4 py-16">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                                <Shield className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-4xl font-bold mb-4">Kebijakan Privasi</h1>
                            <p className="text-muted-foreground">Terakhir diperbarui: 1 Januari 2026</p>
                        </div>

                        <div className="prose prose-neutral dark:prose-invert max-w-none">
                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">1. Informasi yang Kami Kumpulkan</h2>
                                <p className="text-muted-foreground mb-4">
                                    Kami mengumpulkan informasi yang Anda berikan secara langsung kepada kami, termasuk:
                                </p>
                                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                    <li>Informasi akun (nama, email, NIM)</li>
                                    <li>Informasi profil (fakultas, jurusan, angkatan)</li>
                                    <li>Data organisasi yang Anda ikuti</li>
                                    <li>Aktivitas dalam platform</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">2. Penggunaan Informasi</h2>
                                <p className="text-muted-foreground mb-4">
                                    Informasi yang dikumpulkan digunakan untuk:
                                </p>
                                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                    <li>Menyediakan dan memelihara layanan</li>
                                    <li>Memproses keanggotaan organisasi</li>
                                    <li>Mengirim notifikasi terkait aktivitas</li>
                                    <li>Meningkatkan pengalaman pengguna</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">3. Keamanan Data</h2>
                                <p className="text-muted-foreground">
                                    Kami menerapkan langkah-langkah keamanan teknis dan organisasi yang sesuai untuk melindungi informasi pribadi Anda dari akses, penggunaan, atau pengungkapan yang tidak sah.
                                </p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-2xl font-semibold mb-4">4. Hak Pengguna</h2>
                                <p className="text-muted-foreground mb-4">
                                    Anda memiliki hak untuk:
                                </p>
                                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                                    <li>Mengakses data pribadi Anda</li>
                                    <li>Memperbarui atau mengoreksi informasi</li>
                                    <li>Menghapus akun Anda</li>
                                    <li>Menarik persetujuan atas penggunaan data</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-semibold mb-4">5. Hubungi Kami</h2>
                                <p className="text-muted-foreground">
                                    Jika Anda memiliki pertanyaan tentang kebijakan privasi ini, silakan hubungi kami di{" "}
                                    <a href="mailto:privacy@simaorka.id" className="text-primary hover:underline">
                                        privacy@simaorka.id
                                    </a>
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
