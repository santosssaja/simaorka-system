import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { CreateEventForm } from '@/components/create-event-form'

export default async function CreateEventPage() {
  const user = await currentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Buat Acara Baru</h1>
            <p className="text-muted-foreground">
              Buat dan kelola acara organisasi Anda
            </p>
          </div>

          <Card className="p-6">
            <CreateEventForm />
          </Card>
        </div>
      </div>
    </div>
  )
}
