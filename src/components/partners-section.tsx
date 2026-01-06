"use client"

import { motion } from "framer-motion"

export function PartnersSection() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-muted-foreground mb-8">Didukung oleh</p>
          <h3 className="text-2xl font-semibold mb-12">
            Direktorat Kemahasiswaan Universitas Indonesia
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-60">
            <div className="w-32 h-16 bg-muted rounded flex items-center justify-center">
              <span className="font-bold text-sm">Universitas A</span>
            </div>
            <div className="w-32 h-16 bg-muted rounded flex items-center justify-center">
              <span className="font-bold text-sm">Universitas B</span>
            </div>
            <div className="w-32 h-16 bg-muted rounded flex items-center justify-center">
              <span className="font-bold text-sm">Universitas C</span>
            </div>
            <div className="w-32 h-16 bg-muted rounded flex items-center justify-center">
              <span className="font-bold text-sm">Universitas D</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
