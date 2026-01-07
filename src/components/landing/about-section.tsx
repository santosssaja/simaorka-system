"use client"

import { Card } from "@/components/shared/ui/card"
import { GraduationCap, Users2, Shield } from 'lucide-react'
import { motion } from "framer-motion"

const targetUsers = [
  {
    icon: GraduationCap,
    title: "Mahasiswa",
    description: "Cari dan bergabung dengan organisasi sesuai minat dan bakat kamu",
  },
  {
    icon: Users2,
    title: "Pengurus Organisasi",
    description: "Kelola acara, anggota, dan aktivitas organisasi dengan efisien",
  },
  {
    icon: Shield,
    title: "Admin Kampus",
    description: "Pantau dan supervisi aktivitas semua organisasi di kampus",
  },
]

export function AboutSection() {
  return (
    <section id="tentang" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Apa Itu SIMAORKA?
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Sistem terintegrasi untuk mempermudah pengelolaan organisasi kemahasiswaan, mulai dari pendaftaran anggota, perencanaan acara, hingga laporan keuangan—semua dalam satu platform.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {targetUsers.map((user, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 text-center h-full hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <user.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{user.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{user.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
