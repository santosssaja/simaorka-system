import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { CreateAnnouncementForm } from '@/components/create-announcement-form'

export default async function CreateAnnouncementPage() {
  const user = await currentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Buat Pengumuman</h1>
            <p className="text-muted-foreground">
              Posting pengumuman untuk anggota organisasi Anda
            </p>
          </div>

          <Card className="p-6">
            <CreateAnnouncementForm />
          </Card>
        </div>
      </div>
    </div>
  )
}
