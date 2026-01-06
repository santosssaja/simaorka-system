import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { CreateNewsForm } from "@/components/create-news-form"

export default async function CreateNewsPage() {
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
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Tulis Artikel Baru</h1>
            <p className="text-muted-foreground">Bagikan berita dan informasi dari organisasi Anda</p>
          </div>

          <Card className="p-6">
            <CreateNewsForm />
          </Card>
        </div>
      </div>
    </div>
  )
}
