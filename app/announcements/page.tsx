import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, Pin, Plus } from "lucide-react"
import Link from "next/link"

// Mock data
const announcements = [
  {
    id: "1",
    title: "Penerimaan Anggota Baru UKM Robotika",
    content:
      "Pendaftaran anggota baru UKM Robotika dibuka! Daftar sekarang dan kembangkan skill robotika Anda. Periode pendaftaran: 20-30 November 2024.",
    organization: "UKM Robotika",
    author: "Budi Santoso",
    authorRole: "Ketua",
    date: "2024-11-20",
    isPinned: true,
    category: "Pendaftaran",
  },
  {
    id: "2",
    title: "Rapat Koordinasi BEM - Wajib Hadir",
    content:
      "Kepada seluruh pengurus BEM diharapkan hadir dalam rapat koordinasi pada Jumat, 22 November 2024 pukul 15:00 di Ruang Rapat BEM.",
    organization: "BEM Fakultas",
    author: "Siti Rahmawati",
    authorRole: "Sekretaris",
    date: "2024-11-19",
    isPinned: true,
    category: "Rapat",
  },
  {
    id: "3",
    title: "Lomba Design Poster HIMATIKA 2024",
    content:
      'HIMATIKA mengadakan lomba design poster dengan tema "Technology for Humanity". Total hadiah 5 juta rupiah! Daftar sekarang.',
    organization: "HIMATIKA",
    author: "Ahmad Fauzi",
    authorRole: "Ketua Divisi Media",
    date: "2024-11-18",
    isPinned: false,
    category: "Kompetisi",
  },
  {
    id: "4",
    title: "Laporan Keuangan Semester 1 Disetujui",
    content:
      "Laporan keuangan UKM Robotika semester 1 tahun 2024 telah disetujui dalam rapat pleno. Dokumen lengkap dapat diakses di portal organisasi.",
    organization: "UKM Robotika",
    author: "Dewi Lestari",
    authorRole: "Bendahara",
    date: "2024-11-15",
    isPinned: false,
    category: "Keuangan",
  },
]

export default async function AnnouncementsPage() {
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

  const pinnedAnnouncements = announcements.filter((a) => a.isPinned)
  const regularAnnouncements = announcements.filter((a) => !a.isPinned)

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Pengumuman</h1>
            <p className="text-muted-foreground">Informasi terbaru dari organisasi kampus</p>
          </div>
          <Button asChild>
            <Link href="/announcements/create">
              <Plus className="mr-2 h-5 w-5" />
              Buat Pengumuman
            </Link>
          </Button>
        </div>

        {pinnedAnnouncements.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Pin className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Pengumuman Penting</h2>
            </div>
            <div className="space-y-4">
              {pinnedAnnouncements.map((announcement) => (
                <Card key={announcement.id} className="p-6 border-l-4 border-l-primary">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold">{announcement.title}</h3>
                        <Badge variant="secondary">{announcement.category}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{announcement.organization}</span>
                        <span>•</span>
                        <span>
                          {new Date(announcement.date).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                    <Bell className="h-5 w-5 text-primary" />
                  </div>

                  <p className="text-muted-foreground mb-4">{announcement.content}</p>

                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg" alt={announcement.author} />
                      <AvatarFallback>
                        {announcement.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium">{announcement.author}</div>
                      <div className="text-xs text-muted-foreground">{announcement.authorRole}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-xl font-semibold mb-4">Semua Pengumuman</h2>
          <div className="space-y-4">
            {regularAnnouncements.map((announcement) => (
              <Card key={announcement.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{announcement.title}</h3>
                      <Badge variant="outline">{announcement.category}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{announcement.organization}</span>
                      <span>•</span>
                      <span>
                        {new Date(announcement.date).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4">{announcement.content}</p>

                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg" alt={announcement.author} />
                    <AvatarFallback>
                      {announcement.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-medium">{announcement.author}</div>
                    <div className="text-xs text-muted-foreground">{announcement.authorRole}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
