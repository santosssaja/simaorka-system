import { createServerClient } from "@/lib/supabase/server"
import { redirect, notFound } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Users, Calendar, Mail, Phone, MapPin, UserPlus } from 'lucide-react'

// Mock data
const organizationData = {
  '1': {
    id: '1',
    name: 'UKM Robotika',
    description: 'Komunitas mahasiswa yang fokus pada pengembangan robot dan teknologi otomasi. Kami mengadakan workshop rutin, kompetisi, dan proyek kolaboratif.',
    category: 'Teknologi',
    memberCount: 45,
    image: '/robotics-lab.jpg',
    vision: 'Menjadi wadah pengembangan teknologi robotika terbaik di kampus',
    mission: 'Mengembangkan kemampuan mahasiswa dalam bidang robotika dan otomasi melalui pembelajaran praktis dan kompetisi',
    email: 'robotika@university.ac.id',
    phone: '081234567890',
    location: 'Lab Robotika Gedung C Lt. 3',
    established: '2018',
    members: [
      { name: 'Budi Santoso', role: 'Ketua', avatar: '/placeholder.svg?key=mem1' },
      { name: 'Siti Rahmawati', role: 'Wakil Ketua', avatar: '/placeholder.svg?key=mem2' },
      { name: 'Ahmad Fauzi', role: 'Sekretaris', avatar: '/placeholder.svg?key=mem3' },
      { name: 'Dewi Lestari', role: 'Bendahara', avatar: '/placeholder.svg?key=mem4' },
      { name: 'Rudi Hermawan', role: 'Anggota', avatar: '/placeholder.svg?key=mem5' },
    ],
    upcomingEvents: [
      { title: 'Workshop Arduino', date: '25 Nov 2024', time: '13:00 - 17:00' },
      { title: 'Kompetisi Robot Line Follower', date: '2 Des 2024', time: '08:00 - 16:00' },
    ],
  },
}

export default async function OrganizationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const supabase = await createServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  const { id } = await params

  if (!user) {
    redirect('/auth/login')
  }

  const organization = organizationData[id as keyof typeof organizationData]

  if (!organization) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Hero Section */}
        <Card className="overflow-hidden mb-8">
          <div className="h-48 bg-gradient-to-r from-primary/20 to-accent/20 relative">
            <img
              src={organization.image || "/placeholder.svg"}
              alt={organization.name}
              className="w-full h-full object-cover opacity-80"
            />
          </div>
          <div className="p-6">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold">{organization.name}</h1>
                  <Badge>{organization.category}</Badge>
                </div>
                <p className="text-muted-foreground mb-4">{organization.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>{organization.memberCount} anggota</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Berdiri {organization.established}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{organization.location}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Button>
                  <UserPlus className="mr-2 h-5 w-5" />
                  Bergabung
                </Button>
                <Button variant="outline">
                  <Mail className="mr-2 h-5 w-5" />
                  Hubungi
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs Content */}
        <Tabs defaultValue="about" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="about">Tentang</TabsTrigger>
            <TabsTrigger value="members">Anggota</TabsTrigger>
            <TabsTrigger value="events">Acara</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Visi & Misi</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Visi</h3>
                  <p className="text-muted-foreground">{organization.vision}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Misi</h3>
                  <p className="text-muted-foreground">{organization.mission}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Kontak</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <span>{organization.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <span>{organization.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <span>{organization.location}</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="members">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Pengurus Organisasi</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {organization.members.map((member, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{member.name}</div>
                      <div className="text-sm text-muted-foreground">{member.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="events">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Acara Mendatang</h2>
              <div className="space-y-4">
                {organization.upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="bg-primary text-primary-foreground rounded-lg p-3 text-center min-w-[60px]">
                      <div className="text-2xl font-bold">{event.date.split(' ')[0]}</div>
                      <div className="text-xs uppercase">{event.date.split(' ')[1]}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">{event.time}</p>
                    </div>
                    <Button size="sm">Daftar</Button>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
