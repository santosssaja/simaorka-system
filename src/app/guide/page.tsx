import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { Book, CheckCircle, Users, Building2, Calendar, FileText } from "lucide-react"

const guides = [
    {
        title: "Memulai dengan SIMAORKA",
        description: "Pelajari dasar-dasar penggunaan platform.",
        icon: Book,
        steps: [
            "Daftar atau masuk dengan akun Google",
            "Lengkapi profil mahasiswa Anda",
            "Eksplor organisasi yang tersedia",
            "Ajukan keanggotaan ke organisasi"
        ]
    },
    {
        title: "Mengelola Organisasi",
        description: "Panduan untuk admin dan pengurus organisasi.",
        icon: Building2,
        steps: [
            "Akses dashboard organisasi",
            "Kelola anggota dan struktur",
            "Buat pengumuman dan event",
            "Atur keuangan dan dokumen"
        ]
    },
    {
        title: "Mengikuti Event",
        description: "Cara berpartisipasi dalam kegiatan kampus.",
        icon: Calendar,
        steps: [
            "Lihat kalender event",
            "RSVP untuk event yang diminati",
            "Aktifkan pengingat",
            "Berikan feedback setelah event"
        ]
    },
    {
        title: "Manajemen Dokumen",
        description: "Mengelola dan berbagi dokumen organisasi.",
        icon: FileText,
        steps: [
            "Upload dokumen penting",
            "Atur akses dan permission",
            "Bagikan ke anggota",
            "Lacak versi dokumen"
        ]
    }
]

export default function GuidePage() {
    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container px-4 py-16">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                                <Book className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-4xl font-bold mb-4">Panduan Pengguna</h1>
                            <p className="text-lg text-muted-foreground">
                                Langkah-langkah lengkap untuk memaksimalkan penggunaan SIMAORKA.
                            </p>
                        </div>

                        <div className="space-y-8">
                            {guides.map((guide, i) => (
                                <div key={i} className="p-6 rounded-xl border bg-card">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                            <guide.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-semibold mb-2">{guide.title}</h3>
                                            <p className="text-muted-foreground mb-4">{guide.description}</p>
                                            <ul className="space-y-2">
                                                {guide.steps.map((step, j) => (
                                                    <li key={j} className="flex items-center gap-2 text-sm">
                                                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                                                        {step}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
