"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  Instagram,
  Twitter,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Heart
} from "lucide-react"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"

const footerLinks = {
  product: [
    { name: "Fitur", href: "#fitur" },
    { name: "Eksplor Organisasi", href: "/explore" },
    { name: "Kalender Event", href: "/events" },
    { name: "Berita Kampus", href: "/news" },
  ],
  resources: [
    { name: "Dokumentasi", href: "/docs" },
    { name: "Panduan Pengguna", href: "/guide" },
    { name: "FAQ", href: "#faq" },
    { name: "Blog", href: "/blog" },
  ],
  company: [
    { name: "Tentang Kami", href: "/team" },
    { name: "Kontak", href: "/contact" },
    { name: "Karir", href: "/careers" },
    { name: "Mitra", href: "#partners" },
  ],
  legal: [
    { name: "Kebijakan Privasi", href: "/privacy" },
    { name: "Syarat & Ketentuan", href: "/terms" },
    { name: "Lisensi", href: "/license" },
  ],
}

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "https://instagram.com/simaorka" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/simaorka" },
  { name: "GitHub", icon: Github, href: "https://github.com/simaorka" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/simaorka" },
]

export function Footer() {
  return (
    <footer id="kontak" className="relative bg-background border-t border-border overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative mx-auto px-4 lg:px-8">
        {/* Newsletter Section */}
        <div className="py-12 lg:py-16 border-b border-border">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                Tetap Update dengan SIMAORKA
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Dapatkan info terbaru tentang fitur baru, event kampus, dan tips mengelola organisasi.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Masukkan email kamu"
                  className="h-12 bg-muted/50 border-border/50 focus:border-primary"
                />
                <Button type="submit" className="h-12 px-6 shrink-0">
                  Subscribe
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                  <span className="text-primary-foreground font-bold text-xl">S</span>
                </div>
                <span className="font-bold text-2xl">SIMAORKA</span>
              </Link>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-xs">
                Platform manajemen organisasi kampus modern untuk mahasiswa Indonesia.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 text-sm text-muted-foreground">
                <a href="mailto:support@simaorka.id" className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Mail className="w-4 h-4" />
                  support@simaorka.id
                </a>
                <a href="tel:+6281234567890" className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Phone className="w-4 h-4" />
                  +62 812 3456 7890
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span>Kampus Universitas<br />Indonesia</span>
                </div>
              </div>
            </div>

            {/* Link Columns */}
            <div>
              <h4 className="font-semibold mb-4">Produk</h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} SIMAORKA. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Dibuat dengan <Heart className="w-4 h-4 text-red-500 fill-red-500" /> di Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
