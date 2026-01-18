"use client"

import { Button } from "@/components/shared/ui/button"
import { Card, CardContent } from "@/components/shared/ui/card"
import Link from "next/link"
import {
  ArrowRight,
  Building2,
  Calendar,
  FileText,
  Shield,
  Users,
  MessageSquare,
  Vote,
  Sparkles,
  ChevronRight,
  CheckCircle,
  GraduationCap,
  Users2,
} from "lucide-react"
import { TopNav } from "@/components/layout/TopNav"
import { FeaturesSection } from "@/components/landing/features-section"
import { AboutSection } from "@/components/landing/about-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { FAQSection } from "@/components/landing/faq-section"
import { PartnersSection } from "@/components/landing/partners-section"
import { Footer } from "@/components/landing/footer"

// Original features from old code
const features = [
  {
    icon: Building2,
    title: "Manajemen Terpusat",
    description: "Kelola anggota, struktur jabatan, dan administrasi organisasi dalam satu dashboard yang intuitif.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: FileText,
    title: "Transparansi Keuangan",
    description: "Laporan keuangan real-time dengan audit log yang transparan untuk membangun kepercayaan anggota.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Calendar,
    title: "Kalender & Event",
    description: "Jadwal acara terintegrasi dengan notifikasi otomatis dan fitur RSVP untuk anggota.",
    color: "from-orange-500 to-amber-600",
  },
  {
    icon: Shield,
    title: "Sertifikat Digital",
    description: "Bukti kepengurusan yang valid dan terverifikasi menggunakan teknologi blockchain (opsional).",
    color: "from-purple-500 to-pink-600",
  },
  {
    icon: MessageSquare,
    title: "Diskusi & Chat",
    description: "Forum diskusi dan chat grup untuk komunikasi efektif antar anggota organisasi.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Vote,
    title: "Voting Digital",
    description: "Sistem voting yang aman dan transparan untuk pengambilan keputusan organisasi.",
    color: "from-rose-500 to-red-600",
  },
]

const steps = [
  {
    number: "01",
    title: "Eksplor & Temukan",
    description: "Jelajahi berbagai organisasi kampus dan temukan yang sesuai dengan minat dan bakatmu.",
  },
  {
    number: "02",
    title: "Daftar & Bergabung",
    description: "Lengkapi profil dan ajukan diri untuk menjadi anggota. Proses pendaftaran mudah dan transparan.",
  },
  {
    number: "03",
    title: "Berkontribusi",
    description: "Aktif dalam kegiatan, diskusi, dan voting untuk memajukan organisasi bersama-sama.",
  },
]

const stats = [
  { value: "50+", label: "Organisasi Aktif" },
  { value: "2,500+", label: "Mahasiswa Terdaftar" },
  { value: "100+", label: "Event per Bulan" },
  { value: "99%", label: "Kepuasan Pengguna" },
]

// Team data preview
const team = [
  { name: "Ahmad Revaldo", role: "Database Engineer" },
  { name: "Fajrul Falakhil Mujaddid", role: "Project Manager" },
  { name: "Ilham Irwani Musthofa", role: "UI/UX Designer" },
  { name: "Leni Kilalar", role: "Backend Developer" },
  { name: "Santoso", role: "Frontend Developer" },
]

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <TopNav />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-24">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl" />

        <div className="container relative px-4 md:px-6 pt-8 md:pt-12">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
              <Sparkles className="w-4 h-4" />
              Platform Manajemen Organisasi Modern
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              Kelola Organisasi Kampus dengan{" "}
              <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Lebih Mudah
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              SIMAORKA adalah platform terintegrasi untuk mengelola organisasi kemahasiswaan.
              Transparansi, kolaborasi, dan kemudahan dalam satu dashboard.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" asChild className="h-14 px-8 text-lg rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                <Link href="/explore">
                  Eksplor Organisasi
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-14 px-8 text-lg rounded-xl">
                <Link href="/org-request">Ajukan Organisasi Baru</Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-background/50 backdrop-blur-sm border border-border/50">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section (Original with colored cards) */}
      <section id="fitur" className="py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Semua yang Kamu Butuhkan
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Fitur lengkap untuk mengelola organisasi kampus secara profesional dan modern.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, i) => (
              <Card key={i} className="group relative overflow-hidden border-0 bg-background/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color}`} />
                <CardContent className="p-8">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Cara Kerja</h2>
            <p className="text-lg text-muted-foreground">
              Tiga langkah mudah untuk mulai berkontribusi di organisasi kampusmu.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/10" />
                )}
                <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 flex items-center justify-center">
                    <span className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section (Component) */}
      <AboutSection />

      {/* Testimonials Section (Component) */}
      <TestimonialsSection />

      {/* Team Preview Section */}
      <section id="tim" className="py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tim di Balik SIMAORKA
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kami adalah tim developer passionate yang berdedikasi untuk membuat platform manajemen
              organisasi kampus terbaik untuk mahasiswa Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto mb-12">
            {team.map((member, i) => (
              <div key={i} className="group text-center">
                <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-purple-500/20 group-hover:scale-105 transition-transform flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">{member.name.charAt(0)}</span>
                </div>
                <h3 className="font-semibold text-sm">{member.name.split(" ")[0]}</h3>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild className="rounded-xl">
              <Link href="/team">
                Kenali Tim Kami
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partners Section (Component) */}
      <PartnersSection />

      {/* FAQ Section (Component) */}
      <FAQSection />

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="container relative px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Siap Memulai?
            </h2>
            <p className="text-lg md:text-xl text-white/80">
              Bergabunglah dengan ribuan mahasiswa yang sudah menggunakan SIMAORKA untuk mengelola organisasi mereka.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" asChild className="h-14 px-8 text-lg rounded-xl">
                <Link href="/auth/register">
                  Daftar Sekarang
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-14 px-8 text-lg rounded-xl bg-transparent text-white border-white/30 hover:bg-white/10">
                <Link href="/explore">Lihat Organisasi</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer (Component) */}
      <Footer />
    </div>
  )
}
