"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shared/ui/accordion"
import { motion } from "framer-motion"

const faqs = [
  {
    question: "Apakah SIMAORKA gratis untuk digunakan?",
    answer: "Ya, SIMAORKA gratis untuk semua organisasi kemahasiswaan yang terdaftar di universitas partner kami.",
  },
  {
    question: "Bagaimana cara mendaftarkan organisasi saya?",
    answer: "Anda dapat mendaftarkan organisasi melalui menu 'Pengajuan Organisasi' setelah membuat akun. Pengajuan akan diverifikasi oleh admin kampus.",
  },
  {
    question: "Apakah data organisasi aman di SIMAORKA?",
    answer: "Keamanan data adalah prioritas kami. Semua data dienkripsi dan disimpan dengan standar keamanan tinggi. Hanya anggota organisasi yang berwenang yang dapat mengakses data tersebut.",
  },
  {
    question: "Berapa lama proses verifikasi organisasi?",
    answer: "Proses verifikasi biasanya memakan waktu 1-3 hari kerja setelah dokumen lengkap diterima oleh admin kampus.",
  },
  {
    question: "Apakah bisa mengatur level akses anggota?",
    answer: "Ya, SIMAORKA mendukung sistem role management. Anda dapat mengatur ketua, sekretaris, bendahara, anggota biasa, dan role kustom sesuai kebutuhan organisasi.",
  },
  {
    question: "Bagaimana cara mendapatkan bantuan teknis?",
    answer: "Anda dapat menghubungi tim support kami melalui email support@simaorka.id atau WhatsApp yang tertera di bagian footer website.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Temukan jawaban untuk pertanyaan umum tentang SIMAORKA
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
