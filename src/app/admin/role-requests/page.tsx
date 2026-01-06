import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Check, X } from "lucide-react"

// Mock role requests
const roleRequests = [
  {
    id: "1",
    user: {
      name: "Ahmad Fauzi",
      email: "ahmad.fauzi@student.ac.id",
      avatar: "/placeholder.svg?key=user1",
    },
    requestedRole: "Ketua",
    organization: "HIMATIKA",
    currentRole: "Anggota",
    reason: "Saya ingin berkontribusi lebih besar untuk organisasi dan memiliki pengalaman memimpin tim.",
    submittedDate: "2024-11-20",
    status: "pending",
  },
  {
    id: "2",
    user: {
      name: "Siti Rahmawati",
      email: "siti.r@student.ac.id",
      avatar: "/placeholder.svg?key=user2",
    },
    requestedRole: "Sekretaris",
    organization: "UKM Robotika",
    currentRole: "Anggota",
    reason: "Saya memiliki kemampuan organisasi dan administrasi yang baik.",
    submittedDate: "2024-11-19",
    status: "pending",
  },
]

export default async function RoleRequestsPage() {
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
          <h1 className="text-3xl font-bold mb-2">Pengajuan Jabatan</h1>
          <p className="text-muted-foreground">Review dan kelola pengajuan jabatan dari anggota organisasi</p>
        </div>

        <div className="space-y-6">
          {roleRequests.map((request) => (
            <Card key={request.id} className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={request.user.avatar || "/placeholder.svg"} alt={request.user.name} />
                  <AvatarFallback>
                    {request.user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-semibold">{request.user.name}</h3>
                      <p className="text-sm text-muted-foreground">{request.user.email}</p>
                    </div>
                    <Badge variant="outline" className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                      Pending
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Organisasi</p>
                    <p className="font-semibold">{request.organization}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Jabatan Saat Ini</p>
                    <Badge variant="secondary">{request.currentRole}</Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Jabatan Diajukan</p>
                    <Badge variant="default">{request.requestedRole}</Badge>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Alasan</p>
                  <p className="text-sm">{request.reason}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Diajukan pada{" "}
                    {new Date(request.submittedDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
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
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
