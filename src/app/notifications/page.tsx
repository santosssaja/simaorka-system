import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Check, Trash2, Settings } from "lucide-react"

// Mock data
const notifications = [
  {
    id: "1",
    type: "role_request",
    title: "Pengajuan Jabatan Baru",
    message: "Siti Rahmawati mengajukan diri sebagai Sekretaris di UKM Robotika",
    sender: "Siti Rahmawati",
    senderAvatar: "/placeholder.svg?key=notif1",
    organization: "UKM Robotika",
    timestamp: "2024-11-20T10:30:00",
    isRead: false,
    actionUrl: "/organizations/1/requests",
  },
  {
    id: "2",
    type: "event_reminder",
    title: "Reminder: Acara Besok",
    message: "Workshop Arduino Dasar akan dimulai besok pukul 13:00",
    sender: "System",
    senderAvatar: null,
    organization: "UKM Robotika",
    timestamp: "2024-11-20T09:00:00",
    isRead: false,
    actionUrl: "/events/1",
  },
  {
    id: "3",
    type: "announcement",
    title: "Pengumuman Baru",
    message: "Rapat koordinasi BEM dijadwalkan pada Jumat, 22 November",
    sender: "BEM Fakultas",
    senderAvatar: "/placeholder.svg?key=notif3",
    organization: "BEM Fakultas",
    timestamp: "2024-11-19T15:45:00",
    isRead: true,
    actionUrl: "/announcements",
  },
  {
    id: "4",
    type: "approval",
    title: "Laporan Disetujui",
    message: "Laporan keuangan semester 1 Anda telah disetujui",
    sender: "System",
    senderAvatar: null,
    organization: "UKM Robotika",
    timestamp: "2024-11-18T14:20:00",
    isRead: true,
    actionUrl: "/organizations/1/finances",
  },
  {
    id: "5",
    type: "member_join",
    title: "Anggota Baru",
    message: "5 mahasiswa baru bergabung dengan HIMATIKA",
    sender: "System",
    senderAvatar: null,
    organization: "HIMATIKA",
    timestamp: "2024-11-17T11:00:00",
    isRead: true,
    actionUrl: "/organizations/3/members",
  },
]

export default async function NotificationsPage() {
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

  const unreadNotifications = notifications.filter((n) => !n.isRead)
  const readNotifications = notifications.filter((n) => n.isRead)

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Notifikasi</h1>
              <p className="text-muted-foreground">{unreadNotifications.length} notifikasi belum dibaca</p>
            </div>
            <Button variant="outline" asChild>
              <a href="/notifications/settings">
                <Settings className="mr-2 h-5 w-5" />
                Pengaturan
              </a>
            </Button>
          </div>

          <Tabs defaultValue="unread" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="unread" className="relative">
                Belum Dibaca
                {unreadNotifications.length > 0 && (
                  <Badge className="ml-2 h-5 min-w-5 px-1 text-xs">{unreadNotifications.length}</Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="all">Semua</TabsTrigger>
            </TabsList>

            <TabsContent value="unread" className="space-y-4">
              {unreadNotifications.length === 0 ? (
                <Card className="p-12">
                  <div className="text-center">
                    <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">Tidak ada notifikasi baru</h3>
                    <p className="text-muted-foreground">Anda sudah membaca semua notifikasi</p>
                  </div>
                </Card>
              ) : (
                <>
                  <div className="flex justify-end gap-2 mb-4">
                    <Button variant="outline" size="sm">
                      <Check className="mr-2 h-4 w-4" />
                      Tandai Semua Dibaca
                    </Button>
                  </div>
                  {unreadNotifications.map((notification) => (
                    <Card key={notification.id} className="p-6 border-l-4 border-l-primary">
                      <div className="flex gap-4">
                        {notification.senderAvatar ? (
                          <Avatar className="h-10 w-10">
                            <AvatarImage
                              src={notification.senderAvatar || "/placeholder.svg"}
                              alt={notification.sender}
                            />
                            <AvatarFallback>
                              {notification.sender
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                        ) : (
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Bell className="h-5 w-5 text-primary" />
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold">{notification.title}</h3>
                              <p className="text-sm text-muted-foreground">{notification.message}</p>
                            </div>
                            <Badge variant="secondary" className="ml-2">
                              {notification.organization}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <span className="text-xs text-muted-foreground">
                              {new Date(notification.timestamp).toLocaleString("id-ID", {
                                day: "numeric",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                            <div className="flex gap-2">
                              <Button size="sm" variant="ghost">
                                <Check className="h-4 w-4 mr-1" />
                                Tandai Dibaca
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </>
              )}
            </TabsContent>

            <TabsContent value="all" className="space-y-4">
              {notifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`p-6 ${!notification.isRead ? "border-l-4 border-l-primary" : ""}`}
                >
                  <div className="flex gap-4">
                    {notification.senderAvatar ? (
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={notification.senderAvatar || "/placeholder.svg"} alt={notification.sender} />
                        <AvatarFallback>
                          {notification.sender
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        <Bell className="h-5 w-5 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold">{notification.title}</h3>
                          <p className="text-sm text-muted-foreground">{notification.message}</p>
                        </div>
                        <Badge variant="outline" className="ml-2">
                          {notification.organization}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-muted-foreground">
                          {new Date(notification.timestamp).toLocaleString("id-ID", {
                            day: "numeric",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                        <Button size="sm" variant="ghost">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
