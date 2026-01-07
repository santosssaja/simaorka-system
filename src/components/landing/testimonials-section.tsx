"use client"

import { Card } from "@/components/shared/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Quote } from 'lucide-react'
import { motion } from "framer-motion"

const testimonials = [
  {
    quote: "Dulu repot pakai Excel dan WA grup, sekarang semua terpusat. Laporan keuangan jadi lebih rapi dan transparan!",
    name: "Budi Santoso",
    role: "Ketua BEM Universitas",
    avatar: "/professional-man-portrait.png",
  },
  {
    quote: "SIMAORKA memudahkan kami mengelola 50+ anggota dan puluhan acara setiap semester. Highly recommended!",
    name: "Siti Rahma",
    role: "Ketua UKM Robotika",
    avatar: "/professional-woman-portrait.png",
  },
  {
    quote: "Sistem notifikasi real-time sangat membantu koordinasi. Tidak ada lagi info yang terlewat!",
    name: "Ahmad Fauzi",
    role: "Sekretaris HIMATIKA",
    avatar: "/professional-man-portrait-student.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Dipercaya oleh Organisasi Kampus
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Apa kata mereka yang sudah menggunakan SIMAORKA
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
