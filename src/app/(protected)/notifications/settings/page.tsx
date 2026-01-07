import { Backend } from "@/backend"
import { redirect } from "next/navigation"
import { Card } from "@/components/shared/ui/card"
import { NotificationSettingsForm } from "@/components/dashboard/notification-settings-form"

export const dynamic = "force-dynamic"

export default async function NotificationSettingsPage() {
  const user = await Backend.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Pengaturan Notifikasi</h1>
            <p className="text-muted-foreground">Kelola preferensi notifikasi Anda</p>
          </div>

          <Card className="p-6">
            <NotificationSettingsForm />
          </Card>
        </div>
      </div>
    </div>
  )
}
