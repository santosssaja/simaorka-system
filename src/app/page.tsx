"use client"

import { Button } from "@/components/shared/ui/button"
import { Card, CardContent } from "@/components/shared/ui/card"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Building2,
  Calendar,
  FileText,
  Shield,
  MessageSquare,
  Vote,
  Sparkles,
  ChevronRight,
  GraduationCap,
} from "lucide-react"
import { TopNav } from "@/components/layout/TopNav"
import { AboutSection } from "@/components/landing/about-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { FAQSection } from "@/components/landing/faq-section"
import { PartnersSection } from "@/components/landing/partners-section"
import { Footer } from "@/components/landing/footer"
import { FullscreenWrapper } from "@/components/landing/fullscreen-wrapper"
import { FullscreenSection, AnimatedItem } from "@/components/landing/fullscreen-section"

const features = [
  {
    icon: Building2,
    title: "Manajemen Terpusat",
    description: "Kelola anggota, struktur jabatan, dan administrasi organisasi dalam satu dashboard.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: FileText,
    title: "Transparansi Keuangan",
    description: "Laporan keuangan real-time dengan audit log yang transparan.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Calendar,
    title: "Kalender & Event",
    description: "Jadwal acara terintegrasi dengan notifikasi otomatis dan RSVP.",
    color: "from-orange-500 to-amber-600",
  },
  {
    icon: Shield,
    title: "Sertifikat Digital",
    description: "Bukti kepengurusan terverifikasi dengan teknologi blockchain.",
    color: "from-purple-500 to-pink-600",
  },
  {
    icon: MessageSquare,
    title: "Diskusi & Chat",
    description: "Forum diskusi dan chat grup untuk komunikasi efektif.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Vote,
    title: "Voting Digital",
    description: "Sistem voting aman dan transparan untuk keputusan organisasi.",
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
    description: "Lengkapi profil dan ajukan diri untuk menjadi anggota organisasi.",
  },
  {
    number: "03",
    title: "Berkontribusi",
    description: "Aktif dalam kegiatan, diskusi, dan voting untuk memajukan organisasi.",
  },
]

const stats = [
  { value: "50+", label: "Organisasi Aktif" },
  { value: "2,500+", label: "Mahasiswa Terdaftar" },
  { value: "100+", label: "Event per Bulan" },
  { value: "99%", label: "Kepuasan Pengguna" },
]

const team = [
  { name: "Ahmad Revaldo", role: "Database Engineer" },
  { name: "Fajrul Falakhil Mujaddid", role: "Project Manager" },
  { name: "Ilham Irwani Musthofa", role: "UI/UX Designer" },
  { name: "Leni Kilalar", role: "Backend Developer" },
  { name: "Santoso", role: "Frontend Developer" },
]

const sectionIds = [
  "hero",
  "fitur",
  "cara-kerja",
  "tentang",
  "testimonials",
  "tim",
  "partners",
  "faq",
  "cta",
  "footer",
]

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      <TopNav />

      <FullscreenWrapper sectionIds={sectionIds}>
        {/* Hero Section */}
        <FullscreenSection id="hero" background="gradient">
          <div className="container px-4 md:px-6 pt-16">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-4xl mx-auto text-center space-y-8 relative">
              <AnimatedItem delay={0}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
                  <Sparkles className="w-4 h-4" />
                  Platform Manajemen Organisasi Modern
                </div>
              </AnimatedItem>

              <AnimatedItem delay={0.1}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                  Kelola Organisasi Kampus dengan{" "}
                  <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    Lebih Mudah
                  </span>
                </h1>
              </AnimatedItem>

              <AnimatedItem delay={0.2}>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  SIMAORKA adalah platform terintegrasi untuk mengelola organisasi kemahasiswaan.
                  Transparansi, kolaborasi, dan kemudahan dalam satu dashboard.
                </p>
              </AnimatedItem>

              <AnimatedItem delay={0.3}>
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
              </AnimatedItem>

              {/* Stats */}
              <motion.div
                className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    className="text-center p-6 rounded-2xl bg-background/50 backdrop-blur-sm border border-border/50"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                  >
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </FullscreenSection>

        {/* Features Section */}
        <FullscreenSection id="fitur" background="muted">
          <div className="container px-4 md:px-6 py-12">
            <div className="text-center mb-12">
              <AnimatedItem>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  Semua yang Kamu Butuhkan
                </h2>
              </AnimatedItem>
              <AnimatedItem delay={0.1}>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Fitur lengkap untuk mengelola organisasi kampus secara profesional.
                </p>
              </AnimatedItem>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Card className="group relative overflow-hidden border-0 bg-background/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 h-full">
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color}`} />
                    <CardContent className="p-8">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                        <feature.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </FullscreenSection>

        {/* How It Works */}
        <FullscreenSection id="cara-kerja">
          <div className="container px-4 md:px-6 py-12">
            <div className="text-center mb-16">
              <AnimatedItem>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Cara Kerja</h2>
              </AnimatedItem>
              <AnimatedItem delay={0.1}>
                <p className="text-lg text-muted-foreground">
                  Tiga langkah mudah untuk mulai berkontribusi.
                </p>
              </AnimatedItem>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  className="relative"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.5 }}
                >
                  {i < steps.length - 1 && (
                    <motion.div
                      className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/10"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 + 0.3, duration: 0.5 }}
                      style={{ originX: 0 }}
                    />
                  )}
                  <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                    <motion.div
                      className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 flex items-center justify-center"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <span className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                        {step.number}
                      </span>
                    </motion.div>
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FullscreenSection>

        {/* About Section */}
        <FullscreenSection id="tentang" background="muted">
          <AboutSection />
        </FullscreenSection>

        {/* Testimonials Section */}
        <FullscreenSection id="testimonials">
          <TestimonialsSection />
        </FullscreenSection>

        {/* Team Preview Section */}
        <FullscreenSection id="tim" background="muted">
          <div className="container px-4 md:px-6 py-12">
            <div className="text-center mb-12">
              <AnimatedItem>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  Tim di Balik SIMAORKA
                </h2>
              </AnimatedItem>
              <AnimatedItem delay={0.1}>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Developer passionate yang berdedikasi membuat platform terbaik untuk mahasiswa Indonesia.
                </p>
              </AnimatedItem>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto mb-12">
              {team.map((member, i) => (
                <motion.div
                  key={i}
                  className="group text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <motion.div
                    className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <span className="text-2xl font-bold text-primary">{member.name.charAt(0)}</span>
                  </motion.div>
                  <h3 className="font-semibold text-sm">{member.name.split(" ")[0]}</h3>
                  <p className="text-xs text-muted-foreground">{member.role}</p>
                </motion.div>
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
        </FullscreenSection>

        {/* Partners Section */}
        <FullscreenSection id="partners">
          <PartnersSection />
        </FullscreenSection>

        {/* FAQ Section */}
        <FullscreenSection id="faq" background="muted">
          <FAQSection />
        </FullscreenSection>

        {/* CTA Section */}
        <FullscreenSection id="cta" background="dark">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />
          <div className="container relative px-4 md:px-6 text-center py-12">
            <div className="max-w-3xl mx-auto space-y-8">
              <AnimatedItem>
                <h2 className="text-3xl md:text-5xl font-bold text-white">
                  Siap Memulai?
                </h2>
              </AnimatedItem>
              <AnimatedItem delay={0.1}>
                <p className="text-lg md:text-xl text-white/80">
                  Bergabunglah dengan ribuan mahasiswa yang sudah menggunakan SIMAORKA.
                </p>
              </AnimatedItem>
              <AnimatedItem delay={0.2}>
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
              </AnimatedItem>
            </div>
          </div>
        </FullscreenSection>

        {/* Footer */}
        <section id="footer" className="snap-start">
          <Footer />
        </section>
      </FullscreenWrapper>
    </div>
  )
}
