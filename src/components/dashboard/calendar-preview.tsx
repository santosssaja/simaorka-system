"use client"

import { Card } from "@/components/shared/ui/card"
import { Badge } from "@/components/shared/ui/badge"
import { Calendar, Clock, MapPin } from 'lucide-react'
import { motion } from "framer-motion"

const upcomingEvents = [
  {
    date: "20 Nov",
    title: "Penerimaan Anggota Baru",
    organization: "UKM Robotika",
    time: "09:00 - 15:00",
    location: "Gedung A Lt. 3",
  },
  {
    date: "22 Nov",
    title: "Workshop Design Thinking",
    organization: "BEM Fakultas",
    time: "13:00 - 17:00",
    location: "Aula Utama",
  },
  {
    date: "25 Nov",
    title: "Kompetisi Catur Antar Fakultas",
    organization: "UKM Catur",
    time: "08:00 - 16:00",
    location: "Hall Olahraga",
  },
]

export function CalendarPreview() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Acara Mendatang
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Jangan lewatkan berbagai acara menarik dari organisasi kampus
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 hover:shadow-lg transition-shadow h-full">
                <div className="flex items-start gap-4">
                  <div className="bg-primary text-primary-foreground rounded-lg p-3 text-center min-w-[60px]">
                    <div className="text-2xl font-bold">{event.date.split(' ')[0]}</div>
                    <div className="text-xs uppercase">{event.date.split(' ')[1]}</div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="font-semibold text-lg leading-tight">{event.title}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {event.organization}
                    </Badge>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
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
