"use client"

import { Card } from "@/components/shared/ui/card"
import { Building2, Calendar, Users, DollarSign, Bell, Newspaper } from 'lucide-react'
import { motion } from "framer-motion"

const features = [
  {
    icon: Building2,
    title: "Daftar Organisasi",
    description: "Jelajahi semua UKM, atau komunitas kampus dalam satu katalog lengkap dan terstruktur.",
  },
  {
    icon: Calendar,
    title: "Manajemen Acara",
    description: "Buat, promosikan, dan pantau partisipasi acara dengan kalender terintegrasi.",
  },
  {
    icon: Users,
    title: "Kelola Anggota",
    description: "Pendaftaran online, absensi digital, dan database anggota yang terorganisir.",
  },
  {
    icon: DollarSign,
    title: "Laporan Keuangan",
    description: "Catat pemasukan dan pengeluaran organisasi dengan transparan dan mudah.",
  },
  {
    icon: Bell,
    title: "Notifikasi Real-Time",
    description: "Update acara, pengumuman, atau deadline langsung ke notifikasi pengguna.",
  },
  {
    icon: Newspaper,
    title: "Berita & Artikel",
    description: "Divisi media dapat membuat dan publikasikan berita organisasi dengan mudah.",
  },
]

export function FeaturesSection() {
  return (
    <section id="fitur" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Fitur Utama SIMAORKA
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Semua yang Anda butuhkan untuk mengelola organisasi kampus dalam satu platform terintegrasi
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
