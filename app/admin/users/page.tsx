import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Search, Edit, Shield } from "lucide-react"

// Mock users data
const users = [
  {
    id: "1",
    name: "Budi Santoso",
    email: "budi.santoso@student.ac.id",
    avatar: "/placeholder.svg?key=user1",
    role: "superadmin",
    organizations: ["UKM Robotika (Ketua)", "BEM Fakultas"],
    joinedDate: "2023-01-15",
  },
  {
    id: "2",
    name: "Siti Rahmawati",
    email: "siti.r@student.ac.id",
    avatar: "/placeholder.svg?key=user2",
    role: "user",
    organizations: ["HIMATIKA (Sekretaris)", "UKM Musik"],
    joinedDate: "2023-03-20",
  },
  {
    id: "3",
    name: "Ahmad Fauzi",
    email: "ahmad.fauzi@student.ac.id",
    avatar: "/placeholder.svg?key=user3",
    role: "user",
    organizations: ["UKM Robotika (Anggota)"],
    joinedDate: "2023-06-10",
  },
]

export default async function UsersManagementPage() {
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
          <h1 className="text-3xl font-bold mb-2">Kelola Pengguna</h1>
          <p className="text-muted-foreground">Kelola role dan akses pengguna sistem</p>
        </div>

        <Card className="p-6 mb-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Cari pengguna..." className="pl-10" />
            </div>
            <Button variant="outline">Filter Role</Button>
          </div>
        </Card>

        <div className="space-y-4">
          {users.map((userData) => (
            <Card key={userData.id} className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
                  <AvatarFallback>
                    {userData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-semibold">{userData.name}</h3>
                        {userData.role === "superadmin" && (
                          <Badge variant="default" className="gap-1">
                            <Shield className="h-3 w-3" />
                            Super Admin
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{userData.email}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Role
                    </Button>
                  </div>

                  <div className="mt-4">
                    <p className="text-sm font-medium mb-2">Organisasi:</p>
                    <div className="flex flex-wrap gap-2">
                      {userData.organizations.map((org, index) => (
                        <Badge key={index} variant="secondary">
                          {org}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 text-sm text-muted-foreground">
                    Bergabung sejak{" "}
                    {new Date(userData.joinedDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
