import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { TeamContent } from "@/components/landing/team-content"
import { Backend } from "@/backend"

export const dynamic = "force-dynamic"

export default async function TeamPage() {
  const user = await Backend.auth.getUser()
  const notifications = await Backend.notifications.list()

  return (
    <div className="min-h-screen">
      <Navbar user={user} notifications={notifications} />
      <TeamContent />
      <Footer />
    </div>
  )
}
