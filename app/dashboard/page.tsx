import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Calendar, Users, Bell } from "lucide-react"
import Link from "next/link"

export default async function DashboardPage() {
  const useDummyData = process.env.USE_DUMMY_DATA === "true"

  let user = null
  let profile = null

  if (!useDummyData) {
    const supabase = await createServerClient()
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser()

    if (!authUser) {
      redirect("/auth/login")
    }

    user = authUser

    const { data: profileData } = await supabase.from("profiles").select("*").eq("id", authUser.id).single()

    profile = profileData
  } else {
    // Use dummy data
    user = { id: "dummy-user", email: "user@example.com" }
    profile = { full_name: "Demo User", role: "member" }
  }

  const firstName = profile?.full_name?.split(" ")[0] || "Pengguna"

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Selamat Datang, {firstName}!</h1>
          <p className="text-muted-foreground">Kelola organisasi dan aktivitas kampus Anda</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">3</div>
                <div className="text-sm text-muted-foreground">Organisasi</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="text-2xl font-bold">12</div>
                <div className="text-sm text-muted-foreground">Acara Aktif</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-chart-3" />
              </div>
              <div>
                <div className="text-2xl font-bold">156</div>
                <div className="text-sm text-muted-foreground">Total Anggota</div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-chart-4/10 rounded-lg flex items-center justify-center">
                <Bell className="w-6 h-6 text-chart-4" />
              </div>
              <div>
                <div className="text-2xl font-bold">5</div>
                <div className="text-sm text-muted-foreground">Notifikasi</div>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 p-6">
            <h2 className="text-xl font-semibold mb-4">Aksi Cepat</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                <Link href="/organizations">
                  <Building2 className="mr-3 h-5 w-5" />
                  <div className="text-left">
                    <div className="font-semibold">Organisasi Saya</div>
                    <div className="text-xs text-muted-foreground">Kelola organisasi</div>
                  </div>
                </Link>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                <Link href="/events">
                  <Calendar className="mr-3 h-5 w-5" />
                  <div className="text-left">
                    <div className="font-semibold">Kalender Acara</div>
                    <div className="text-xs text-muted-foreground">Lihat & buat acara</div>
                  </div>
                </Link>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                <Link href="/members">
                  <Users className="mr-3 h-5 w-5" />
                  <div className="text-left">
                    <div className="font-semibold">Kelola Anggota</div>
                    <div className="text-xs text-muted-foreground">Database anggota</div>
                  </div>
                </Link>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-4 bg-transparent" asChild>
                <Link href="/news">
                  <Bell className="mr-3 h-5 w-5" />
                  <div className="text-left">
                    <div className="font-semibold">Berita & Artikel</div>
                    <div className="text-xs text-muted-foreground">Publikasi konten</div>
                  </div>
                </Link>
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Notifikasi Terbaru</h2>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Pengajuan jabatan baru</p>
                  <p className="text-xs text-muted-foreground">2 jam yang lalu</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Acara besok: Workshop Design</p>
                  <p className="text-xs text-muted-foreground">5 jam yang lalu</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-muted-foreground rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Laporan keuangan disetujui</p>
                  <p className="text-xs text-muted-foreground">1 hari yang lalu</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
