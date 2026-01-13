import { Button } from "@/components/shared/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import Link from "next/link"
import { ArrowRight, Building2, Calendar, FileText, Shield } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-background">
        <div className="max-w-4xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Sistem Manajemen Organisasi <span className="text-primary">Kampus Modern</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Kelola organisasi, keuangan, acara, dan rekrutmen anggota dalam satu platform terintegrasi. Transparan, kolaboratif, dan mudah digunakan.
          </p>
          <div className="flex items-center justify-center gap-4 pt-4">
            <Button size="lg" asChild className="h-12 px-8 text-lg">
              <Link href="/explore">Eksplor Organisasi</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 px-8 text-lg">
              <Link href="/org-request">Ajukan Organisasi</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Kenapa SIMAORKA?</h2>
            <p className="text-muted-foreground">Solusi lengkap untuk dinamika organisasi mahasiswa.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <Building2 className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Manajemen Terpusat</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Kelola anggota, struktur jabatan, dan administrasi organisasi dalam satu dashboard.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <FileText className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Transparansi Data</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Laporan keuangan dan audit log yang transparan untuk kepercayaan anggota.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Calendar className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Kalender & Event</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Jadwal acara terintegrasi dengan notifikasi otomatis ke seluruh anggota.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Shield className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Sertifikat Digital</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Bukti kepengurusan yang valid dan terverifikasi (opsional Web3 support).
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Cara Kerja</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">1</div>
              <h3 className="font-bold text-xl">Masuk & Eksplor</h3>
              <p className="text-muted-foreground">Login dengan akun kampusmu dan temukan organisasi yang sesuai minatmu.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">2</div>
              <h3 className="font-bold text-xl">Daftar & Bergabung</h3>
              <p className="text-muted-foreground">Lengkapi profil dan ajukan diri untuk menjadi anggota atau pengurus.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">3</div>
              <h3 className="font-bold text-xl">Berkontribusi</h3>
              <p className="text-muted-foreground">Aktif dalam kegiatan, diskusi, dan voting untuk memajukan organisasimu.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-slate-300">
        <div className="container px-4 md:px-6 grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-lg font-bold text-white mb-4">SIMAORKA</h4>
            <p className="text-sm leading-relaxed">
              Platform manajemen organisasi kemahasiswaan yang modern, transparan, veirifiable.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Tautan</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white">Tentang Kami</Link></li>
              <li><Link href="/explore" className="hover:text-white">Daftar Organisasi</Link></li>
              <li><Link href="/events" className="hover:text-white">Kalender Acara</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm">
              <li>Gedung Kemahasiswaan Lt. 1</li>
              <li>Universitas Teknologi</li>
              <li>Email: help@simaorka.ac.id</li>
            </ul>
          </div>
        </div>
        <div className="container px-4 mt-8 pt-8 border-t border-slate-800 text-center text-sm">
          © 2024 SIMAORKA All rights reserved.
        </div>
      </footer>
    </div>
  )
}
