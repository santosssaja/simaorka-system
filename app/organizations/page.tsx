import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Building2, Users, Plus, Search } from 'lucide-react'
import Link from 'next/link'

// Mock data - will be replaced with database
const organizations = [
  {
    id: '1',
    name: 'UKM Robotika',
    description: 'Komunitas mahasiswa yang fokus pada pengembangan robot dan teknologi otomasi',
    category: 'Teknologi',
    memberCount: 45,
    image: '/futuristic-robotics-lab.png',
  },
  {
    id: '2',
    name: 'BEM Fakultas Teknik',
    description: 'Badan Eksekutif Mahasiswa yang mewakili aspirasi mahasiswa fakultas teknik',
    category: 'Kemahasiswaan',
    memberCount: 32,
    image: '/student-council.jpg',
  },
  {
    id: '3',
    name: 'HIMATIKA',
    description: 'Himpunan Mahasiswa Teknik Informatika',
    category: 'Himpunan',
    memberCount: 156,
    image: '/computer-science.jpg',
  },
  {
    id: '4',
    name: 'UKM Musik',
    description: 'Wadah bagi mahasiswa yang memiliki minat dan bakat di bidang musik',
    category: 'Seni',
    memberCount: 67,
    image: '/music-band.jpg',
  },
  {
    id: '5',
    name: 'Komunitas Fotografi',
    description: 'Mengembangkan kemampuan fotografi dan videografi mahasiswa',
    category: 'Seni',
    memberCount: 89,
    image: '/photography-still-life.png',
  },
  {
    id: '6',
    name: 'UKM Olahraga Basket',
    description: 'Unit kegiatan mahasiswa untuk olahraga basket',
    category: 'Olahraga',
    memberCount: 34,
    image: '/basketball-action.png',
  },
]

export default async function OrganizationsPage() {
  const user = await currentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Organisasi Kampus</h1>
            <p className="text-muted-foreground">Jelajahi dan bergabung dengan organisasi</p>
          </div>
          <Button asChild>
            <Link href="/organizations/create">
              <Plus className="mr-2 h-5 w-5" />
              Ajukan Organisasi Baru
            </Link>
          </Button>
        </div>

        <Card className="p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Cari organisasi..." 
                className="pl-10"
              />
            </div>
            <Button variant="outline">Filter</Button>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {organizations.map((org) => (
            <Card key={org.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-muted overflow-hidden">
                <img 
                  src={org.image || "/placeholder.svg"} 
                  alt={org.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold">{org.name}</h3>
                  <Badge variant="secondary">{org.category}</Badge>
                </div>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {org.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{org.memberCount} anggota</span>
                  </div>
                  <Button size="sm" asChild>
                    <Link href={`/organizations/${org.id}`}>
                      Lihat Detail
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
