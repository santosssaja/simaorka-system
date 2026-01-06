import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Users, Calendar, FileText, AlertCircle, TrendingUp } from "lucide-react"

// Mock data - will be replaced with real data
const stats = {
  totalOrganizations: 45,
  pendingOrganizations: 8,
  totalUsers: 1234,
  totalEvents: 156,
  pendingRoleRequests: 12,
  totalAnnouncements: 89,
}

const recentActivities = [
  {
    id: "1",
    type: "org_request",
    title: "Pengajuan Organisasi Baru",
    description: "UKM Fotografi mengajukan pendaftaran organisasi",
    timestamp: "2024-11-20T10:30:00",
    status: "pending",
  },
  {
    id: "2",
    type: "role_request",
    title: "Pengajuan Jabatan",
    description: "Ahmad Fauzi mengajukan diri sebagai Ketua HIMATIKA",
    timestamp: "2024-11-20T09:15:00",
    status: "pending",
  },
  {
    id: "3",
    type: "org_approved",
    title: "Organisasi Disetujui",
    description: "UKM Basket telah disetujui dan aktif",
    timestamp: "2024-11-19T16:45:00",
    status: "approved",
  },
  {
    id: "4",
    type: "event_created",
    title: "Acara Baru",
    description: "Workshop UI/UX Design dibuat oleh HIMATIKA",
    timestamp: "2024-11-19T14:20:00",
    status: "info",
  },
]

export default async function AdminDashboardPage() {
  const useDummyData = process.env.USE_DUMMY_DATA === "true"

  if (!useDummyData) {
    const supabase = await createServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      redirect("/auth/login")
    }

    // Check if user is superadmin
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

    if (profile?.role !== "superadmin") {
      redirect("/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Kelola sistem SIMAORKA</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              {stats.pendingOrganizations > 0 && (
                <Badge variant="destructive">{stats.pendingOrganizations} Pending</Badge>
              )}
            </div>
            <div className="text-2xl font-bold mb-1">{stats.totalOrganizations}</div>
            <div className="text-sm text-muted-foreground">Total Organisasi</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
              {stats.pendingRoleRequests > 0 && (
                <Badge variant="destructive">{stats.pendingRoleRequests} Pending</Badge>
              )}
            </div>
            <div className="text-2xl font-bold mb-1">{stats.totalUsers}</div>
            <div className="text-sm text-muted-foreground">Total Pengguna</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-chart-3" />
              </div>
            </div>
            <div className="text-2xl font-bold mb-1">{stats.totalEvents}</div>
            <div className="text-sm text-muted-foreground">Total Acara</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-chart-4/10 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-chart-4" />
              </div>
            </div>
            <div className="text-2xl font-bold mb-1">{stats.totalAnnouncements}</div>
            <div className="text-sm text-muted-foreground">Total Pengumuman</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-chart-5/10 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-chart-5" />
              </div>
            </div>
            <div className="text-2xl font-bold mb-1">{stats.pendingOrganizations + stats.pendingRoleRequests}</div>
            <div className="text-sm text-muted-foreground">Pending Requests</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="text-2xl font-bold mb-1">+12%</div>
            <div className="text-sm text-muted-foreground">Pertumbuhan Bulan Ini</div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 p-6">
            <h2 className="text-xl font-semibold mb-6">Aktivitas Terbaru</h2>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      activity.status === "pending"
                        ? "bg-yellow-500"
                        : activity.status === "approved"
                          ? "bg-green-500"
                          : "bg-blue-500"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold">{activity.title}</h3>
                      <span className="text-xs text-muted-foreground">
                        {new Date(activity.timestamp).toLocaleString("id-ID", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">Aksi Cepat</h2>
            <div className="space-y-3">
              <a
                href="/admin/organizations/pending"
                className="block p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">Pending Organizations</span>
                  <Badge variant="destructive">{stats.pendingOrganizations}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Review dan setujui</p>
              </a>
              <a
                href="/admin/role-requests"
                className="block p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">Pengajuan Jabatan</span>
                  <Badge variant="destructive">{stats.pendingRoleRequests}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Kelola jabatan</p>
              </a>
              <a href="/admin/users" className="block p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Kelola Pengguna</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Edit role & akses</p>
              </a>
              <a href="/admin/settings" className="block p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Pengaturan Sistem</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Konfigurasi global</p>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
