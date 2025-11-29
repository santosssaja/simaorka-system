import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Users, Plus } from "lucide-react"
import Link from "next/link"
import { EventCalendar } from "@/components/event-calendar"

// Mock data
const upcomingEvents = [
  {
    id: "1",
    title: "Workshop Arduino Dasar",
    organization: "UKM Robotika",
    date: "2024-11-25",
    time: "13:00 - 17:00",
    location: "Lab Robotika Gedung C Lt. 3",
    participants: 45,
    maxParticipants: 50,
    type: "Workshop",
    description: "Workshop pengenalan dasar Arduino untuk pemula",
  },
  {
    id: "2",
    title: "Rapat Koordinasi BEM",
    organization: "BEM Fakultas",
    date: "2024-11-22",
    time: "15:00 - 17:00",
    location: "Ruang Rapat BEM",
    participants: 25,
    maxParticipants: 30,
    type: "Rapat",
    description: "Koordinasi program kerja semester ini",
  },
  {
    id: "3",
    title: "Kompetisi Robot Line Follower",
    organization: "UKM Robotika",
    date: "2024-12-02",
    time: "08:00 - 16:00",
    location: "Hall Olahraga",
    participants: 120,
    maxParticipants: 150,
    type: "Kompetisi",
    description: "Kompetisi robot line follower tingkat universitas",
  },
  {
    id: "4",
    title: "Pensi HIMATIKA 2024",
    organization: "HIMATIKA",
    date: "2024-11-28",
    time: "18:00 - 22:00",
    location: "Aula Utama",
    participants: 200,
    maxParticipants: 300,
    type: "Acara",
    description: "Pentas seni tahunan HIMATIKA",
  },
]

export default async function EventsPage() {
  const useDummyData = process.env.USE_DUMMY_DATA === "true"

  if (!useDummyData) {
    const supabase = await createServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      redirect("/auth/login")
    }
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Kalender Acara</h1>
            <p className="text-muted-foreground">Jelajahi dan daftar acara organisasi kampus</p>
          </div>
          <Button asChild>
            <Link href="/events/create">
              <Plus className="mr-2 h-5 w-5" />
              Buat Acara Baru
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <EventCalendar events={upcomingEvents} />
            </Card>
          </div>

          <div>
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Filter Acara</h2>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Semua Acara
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Workshop
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Kompetisi
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Rapat
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Acara Sosial
                </Button>
              </div>
            </Card>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Acara Mendatang</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{event.title}</h3>
                    <p className="text-sm text-muted-foreground">{event.organization}</p>
                  </div>
                  <Badge>{event.type}</Badge>
                </div>

                <p className="text-muted-foreground text-sm mb-4">{event.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {new Date(event.date).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {event.participants}/{event.maxParticipants} peserta
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1" size="sm" asChild>
                    <Link href={`/events/${event.id}`}>Lihat Detail</Link>
                  </Button>
                  <Button variant="outline" size="sm">
                    Daftar
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
