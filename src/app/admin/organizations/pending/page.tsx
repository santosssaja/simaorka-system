import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, X, Eye } from "lucide-react"

// Mock pending organizations
const pendingOrganizations = [
  {
    id: "1",
    name: "UKM Fotografi Kampus",
    category: "Seni & Budaya",
    submittedBy: "Dewi Lestari",
    submittedDate: "2024-11-20",
    description: "Komunitas mahasiswa yang fokus pada pengembangan skill fotografi dan videografi",
    vision: "Menjadi wadah pengembangan fotografi terbaik di kampus",
    mission: "Mengembangkan kemampuan fotografi mahasiswa melalui workshop dan kompetisi",
    contact: "081234567890",
    email: "fotografi@university.ac.id",
  },
  {
    id: "2",
    name: "Komunitas Pemrograman Kompetitif",
    category: "Teknologi",
    submittedBy: "Ahmad Fauzi",
    submittedDate: "2024-11-19",
    description: "Wadah bagi mahasiswa yang ingin mengasah skill competitive programming",
    vision: "Mencetak programmer kompetitif berkelas internasional",
    mission: "Memberikan pelatihan dan pendampingan dalam competitive programming",
    contact: "081234567891",
    email: "cp@university.ac.id",
  },
]

export default async function PendingOrganizationsPage() {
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Pengajuan Organisasi</h1>
          <p className="text-muted-foreground">Review dan setujui pengajuan organisasi baru</p>
        </div>

        <div className="space-y-6">
          {pendingOrganizations.map((org) => (
            <Card key={org.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-semibold">{org.name}</h3>
                    <Badge>{org.category}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Diajukan oleh {org.submittedBy} •{" "}
                    {new Date(org.submittedDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                </div>
                <Badge variant="outline" className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                  Pending Review
                </Badge>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="font-semibold mb-1">Deskripsi</h4>
                  <p className="text-muted-foreground">{org.description}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-1">Visi</h4>
                    <p className="text-muted-foreground text-sm">{org.vision}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Misi</h4>
                    <p className="text-muted-foreground text-sm">{org.mission}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-1">Kontak</h4>
                    <p className="text-muted-foreground text-sm">{org.contact}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-muted-foreground text-sm">{org.email}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="default" className="flex-1">
                  <Check className="mr-2 h-4 w-4" />
                  Setujui
                </Button>
                <Button variant="destructive" className="flex-1">
                  <X className="mr-2 h-4 w-4" />
                  Tolak
                </Button>
                <Button variant="outline">
                  <Eye className="mr-2 h-4 w-4" />
                  Detail
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
