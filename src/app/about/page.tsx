"use client"

import { TopNav } from "@/components/layout/TopNav"
import { AboutSection } from "@/components/landing/about-section"
import { Footer } from "@/components/landing/footer"
import { Card } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import Link from "next/link"
import { GraduationCap, Users2, Shield, Sparkles, ArrowRight } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            <TopNav />

            {/* Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary/5 via-background to-background overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl" />
                <div className="container px-4 md:px-6">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-6">
                            <Sparkles className="w-4 h-4" />
                            Tentang Platform
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Apa Itu SIMAORKA?
                        </h1>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            SIMAORKA (Sistem Manajemen Organisasi Kampus) adalah platform terintegrasi untuk mempermudah
                            pengelolaan organisasi kemahasiswaan, mulai dari pendaftaran anggota, perencanaan acara,
                            hingga laporan keuangan—semua dalam satu platform yang modern dan transparan.
                        </p>
                    </div>
                </div>
            </section>

            {/* Target Users */}
            <AboutSection />

            {/* Mission */}
            <section className="py-20 bg-muted/30">
                <div className="container px-4 md:px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-12">
                            <Card className="p-8">
                                <h2 className="text-2xl font-bold mb-4">Visi</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Menjadi platform manajemen organisasi kemahasiswaan terdepan di Indonesia yang
                                    memberdayakan mahasiswa untuk berkolaborasi, berinovasi, dan berkontribusi
                                    secara transparan.
                                </p>
                            </Card>
                            <Card className="p-8">
                                <h2 className="text-2xl font-bold mb-4">Misi</h2>
                                <ul className="text-muted-foreground space-y-2 leading-relaxed">
                                    <li>• Menyediakan platform yang mudah digunakan untuk semua organisasi kampus</li>
                                    <li>• Meningkatkan transparansi keuangan dan administrasi organisasi</li>
                                    <li>• Memfasilitasi kolaborasi dan komunikasi antar anggota</li>
                                    <li>• Mendukung pengembangan soft skills mahasiswa melalui organisasi</li>
                                </ul>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA to Team */}
            <section className="py-20">
                <div className="container px-4 md:px-6">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-4">Kenali Tim Kami</h2>
                        <p className="text-lg text-muted-foreground mb-8">
                            SIMAORKA dibangun oleh tim developer yang passionate dan berdedikasi untuk
                            membuat platform manajemen organisasi kampus terbaik.
                        </p>
                        <Button size="lg" asChild>
                            <Link href="/team">
                                Lihat Tim
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
