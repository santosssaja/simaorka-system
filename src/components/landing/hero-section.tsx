"use client"

import { Button } from "@/components/shared/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { createBrowserClient } from "@/lib/supabase/client"

export function HeroSection() {
  const [isSignedIn, setIsSignedIn] = useState(false)

  useEffect(() => {
    const supabase = createBrowserClient()

    // Check initial auth state
    supabase.auth.getUser().then(({ data: { user } }) => {
      setIsSignedIn(!!user)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setIsSignedIn(!!session?.user)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary">
              <Sparkles className="w-4 h-4" />
              Platform Manajemen Organisasi Modern
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
              Kelola Organisasi Kampusmu dengan <span className="text-primary">Mudah, Terpusat</span>, dan Modern!
            </h1>

            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Sistem terintegrasi untuk mempermudah pengelolaan organisasi kemahasiswaan, mulai dari pendaftaran
              anggota, perencanaan acara, hingga laporan keuangan—semua dalam satu platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              {isSignedIn ? (
                <Button size="lg" className="text-base" asChild>
                  <Link href="/dashboard">
                    Buka Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              ) : (
                <Button size="lg" className="text-base" asChild>
                  <Link href="/auth/sign-up">
                    Mulai Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              )}
              <Button size="lg" variant="outline" className="text-base bg-transparent" asChild>
                <Link href="#fitur">Pelajari Lebih Lanjut</Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm text-muted-foreground">Organisasi Terdaftar</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-3xl font-bold">10K+</div>
                <div className="text-sm text-muted-foreground">Mahasiswa Aktif</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-3xl font-bold">2K+</div>
                <div className="text-sm text-muted-foreground">Acara Terkelola</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-8">
              <img
                src="/modern-university-campus.png"
                alt="Kampus Modern"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              className="absolute -top-4 -right-4 bg-card p-4 rounded-xl shadow-lg border border-border"
            >
              <div className="text-sm font-medium">Acara Mendatang</div>
              <div className="text-2xl font-bold text-primary">24</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-card p-4 rounded-xl shadow-lg border border-border"
            >
              <div className="text-sm font-medium">Organisasi Aktif</div>
              <div className="text-2xl font-bold text-accent">156</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
