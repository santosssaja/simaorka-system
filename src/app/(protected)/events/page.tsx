import { Backend } from "@/backend"
import { redirect } from "next/navigation"
import { Card } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Calendar, Clock, MapPin, Users, Plus } from "lucide-react"
import Link from "next/link"
import { EventCalendar } from "@/components/dashboard/event-calendar"

export const dynamic = "force-dynamic"

export default async function EventsPage() {
  const user = await Backend.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const upcomingEvents = await Backend.events.list()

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
                    <p className="text-sm text-muted-foreground">Organization</p>
                  </div>
                  <Badge>{event.status}</Badge>
                </div>

                <p className="text-muted-foreground text-sm mb-4">{event.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {new Date(event.start_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {new Date(event.start_at).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })} -
                      {new Date(event.end_at).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {event.attendees_count || 0}/{event.max_attendees || "-"} peserta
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
