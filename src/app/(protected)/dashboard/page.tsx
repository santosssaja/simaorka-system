import { Backend } from "@/backend"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Bell, Calendar, ChevronRight } from "lucide-react"
import Link from "next/link"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const user = await Backend.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch data
  const notifications = await Backend.notifications.list()
  // Mock fetching "My Orgs" - in reality, we'd need a backend method for this or filter members
  const allOrgs = await Backend.organizations.list()
  // Filter where user is member (this requires checking members of each org - expensive without specific API)
  // For prototype, we'll just pick the first 3 or simulate it
  const myOrgs = allOrgs.slice(0, 3)
  const events = await Backend.events.list() // Global events

  return (
    <div className="space-y-8 p-4 lg:p-8 min-h-screen bg-muted/10">

      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Halo, {user.full_name || "Mahasiswa"}!</h1>
          <p className="text-muted-foreground">Selamat datang kembali. Kamu terdaftar di {myOrgs.length} organisasi.</p>
        </div>
        <Button asChild>
          <Link href="/explore">Temukan Organisasi Baru</Link>
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">

          {/* My Organizations */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Organisasi Saya</h2>
              <Link href="/organizations" className="text-sm text-primary hover:underline">Lihat Semua</Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {myOrgs.map(org => (
                <Card key={org.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    <Avatar className="h-12 w-12 border">
                      <AvatarImage src={org.logo_url} />
                      <AvatarFallback>{org.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="overflow-hidden">
                      <CardTitle className="text-base truncate">{org.name}</CardTitle>
                      <div className="flex gap-2 text-xs text-muted-foreground mt-1">
                        <Badge variant="secondary" className="text-[10px]">Anggota</Badge>
                        {/* Mock conditional role */}
                        {Math.random() > 0.5 && <Badge variant="default" className="text-[10px]">Pengurus</Badge>}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground py-2 line-clamp-2">
                    {org.description || "Tidak ada deskripsi."}
                  </CardContent>
                  <CardFooter className="pt-2">
                    <Button size="sm" variant="outline" className="w-full" asChild>
                      <Link href={`/org/${org.slug}/dashboard`}>Masuk Dashboard</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
              {myOrgs.length === 0 && (
                <div className="col-span-full text-center p-8 border rounded-lg bg-background text-muted-foreground">
                  Kamu belum bergabung dengan organisasi manapun.
                </div>
              )}
            </div>
          </section>

          {/* Upcoming Events */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Acara Terdekat</h2>
              <Link href="/events" className="text-sm text-primary hover:underline">Lihat Kalender</Link>
            </div>
            <div className="space-y-4">
              {events.slice(0, 3).map(event => (
                <Card key={event.id} className="flex flex-col sm:flex-row overflow-hidden">
                  <div className="sm:w-32 bg-primary/10 flex flex-col items-center justify-center p-4 text-primary text-center">
                    <span className="text-2xl font-bold">{new Date(event.start_at).getDate()}</span>
                    <span className="text-xs uppercase">{new Date(event.start_at).toLocaleString('default', { month: 'short' })}</span>
                  </div>
                  <div className="flex-1 p-4 flex flex-col justify-center">
                    <h3 className="font-semibold text-lg">{event.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(event.start_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span>•</span>
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <div className="p-4 flex items-center">
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={`/events/${event.id}`}>Detail</Link>
                    </Button>
                  </div>
                </Card>
              ))}
              {events.length === 0 && <p className="text-muted-foreground text-sm">Belum ada acara mendatang.</p>}
            </div>
          </section>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          {/* Recent Notifications */}
          <Card>
            <CardHeader className="pb-3 border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Bell className="h-4 w-4" /> Notifikasi
                </CardTitle>
                {notifications.length > 0 && <Badge variant="destructive" className="rounded-full px-1.5 py-0.5 text-[10px]">{notifications.length}</Badge>}
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y max-h-[300px] overflow-y-auto">
                {notifications.slice(0, 5).map(notif => (
                  <div key={notif.id} className="p-4 hover:bg-muted/50 transition-colors">
                    <p className="text-sm font-medium leading-none mb-1">{notif.title}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">{notif.message}</p>
                    <p className="text-[10px] text-muted-foreground mt-2 text-right">{new Date(notif.created_at).toLocaleDateString()}</p>
                  </div>
                ))}
                {notifications.length === 0 && <div className="p-6 text-center text-xs text-muted-foreground">Tidak ada notifikasi baru.</div>}
              </div>
            </CardContent>
            <CardFooter className="p-2 border-t bg-muted/20">
              <Button variant="ghost" size="sm" className="w-full text-xs h-8" asChild>
                <Link href="/notifications">Lihat Semua</Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Quick Profile/Stats or other widget */}
          <Card className="bg-gradient-to-br from-primary/90 to-blue-700 text-primary-foreground border-none">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">Lengkapi Profilmu</h3>
              <p className="text-xs text-primary-foreground/80">
                Data akademikmu belum lengkap. Lengkapi sekarang untuk mendaftar organisasi.
              </p>
              <Button size="sm" variant="secondary" className="w-full">
                Lengkapi Profil
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
