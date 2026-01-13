import { Backend } from "@/backend"
import { notFound } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Calendar, MapPin, Mail, Globe, Facebook, Instagram } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function PublicOrgDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const organization = await Backend.organizations.getBySlug(slug)

    if (!organization) {
        notFound()
    }

    const members = await Backend.organizations.getMembers(organization.id)
    const events = await Backend.events.list(organization.id)
    const news = await Backend.news.list(organization.id) // Assuming list supports orgId filtering

    return (
        <div className="min-h-screen pb-20">
            {/* Hero / Header */}
            <div className="bg-muted/30 py-12 border-b">
                <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center gap-8">
                    <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                        <AvatarImage src={organization.logo_url} />
                        <AvatarFallback className="text-4xl">{organization.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-center md:text-left space-y-4">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold">{organization.name}</h1>
                            <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
                                <Badge variant="secondary">Akademik</Badge>
                                <Badge>Open Member</Badge>
                            </div>
                        </div>
                        <p className="text-muted-foreground max-w-2xl text-lg">{organization.description}</p>
                        <div className="flex gap-4 justify-center md:justify-start">
                            <Button size="lg">Daftar Sekarang</Button>
                            <Button variant="outline" size="lg">Hubungi Kami</Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs Navigation */}
            <div className="container px-4 md:px-6 py-8">
                <Tabs defaultValue="about" className="space-y-8">
                    <TabsList className="w-full justify-start h-12 p-1 bg-muted/20">
                        <TabsTrigger value="about" className="h-10 px-8 text-base">Tentang</TabsTrigger>
                        <TabsTrigger value="members" className="h-10 px-8 text-base">Pengurus</TabsTrigger>
                        <TabsTrigger value="events" className="h-10 px-8 text-base">Acara</TabsTrigger>
                        <TabsTrigger value="news" className="h-10 px-8 text-base">Berita</TabsTrigger>
                        <TabsTrigger value="contact" className="h-10 px-8 text-base">Kontak</TabsTrigger>
                    </TabsList>

                    {/* Tab: Tentang */}
                    <TabsContent value="about" className="space-y-8">
                        <div className="grid md:grid-cols-2 gap-12">
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold">Profil Organisasi</h2>
                                <div className="prose dark:prose-invert">
                                    {/* Mock description content because TSD says "Deskripsi Panjang" */}
                                    <p>
                                        {organization.description}
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <Card>
                                    <CardHeader><CardTitle>Visi</CardTitle></CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">Menjadi organisasi yang unggul dan inovatif.</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader><CardTitle>Misi</CardTitle></CardHeader>
                                    <CardContent>
                                        <ul className="list-disc ml-4 text-muted-foreground space-y-2">
                                            <li>Mengembangkan potensi anggota.</li>
                                            <li>Berkontribusi untuk masyarakat luas.</li>
                                        </ul>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </TabsContent>

                    {/* Tab: Pengurus */}
                    <TabsContent value="members">
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {members.slice(0, 8).map(member => (
                                <Card key={member.id} className="text-center">
                                    <CardHeader>
                                        <div className="mx-auto mb-2">
                                            <Avatar className="h-24 w-24">
                                                <AvatarImage src={member.user?.avatar_url} />
                                                <AvatarFallback>{member.user?.full_name?.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                        </div>
                                        <CardTitle className="text-lg">{member.user?.full_name}</CardTitle>
                                        <p className="text-sm text-muted-foreground font-medium">{member.roles.join(", ")}</p>
                                    </CardHeader>
                                </Card>
                            ))}
                            {members.length === 0 && <p className="text-muted-foreground col-span-full text-center">Belum ada data pengurus.</p>}
                        </div>
                    </TabsContent>

                    {/* Tab: Acara */}
                    <TabsContent value="events">
                        <div className="grid md:grid-cols-3 gap-6">
                            {events.map(event => (
                                <Card key={event.id}>
                                    <CardHeader>
                                        <CardTitle>{event.title}</CardTitle>
                                        <div className="flex items-center text-sm text-muted-foreground gap-2 mt-2">
                                            <Calendar className="h-4 w-4" />
                                            <span>{new Date(event.start_at).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center text-sm text-muted-foreground gap-2">
                                            <MapPin className="h-4 w-4" />
                                            <span>{event.location}</span>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm line-clamp-2">{event.description}</p>
                                        <Button className="w-full mt-4" variant="outline">Lihat Detail</Button>
                                    </CardContent>
                                </Card>
                            ))}
                            {events.length === 0 && <p className="text-muted-foreground col-span-full text-center">Belum ada agenda acara publik.</p>}
                        </div>
                    </TabsContent>

                    {/* Tab: Berita */}
                    <TabsContent value="news">
                        <div className="grid md:grid-cols-2 gap-6">
                            {news.map(item => (
                                <Card key={item.id} className="flex flex-row overflow-hidden">
                                    <div className="w-1/3 bg-muted">
                                        {/* Placeholder image */}
                                        <div className="w-full h-full bg-slate-200"></div>
                                    </div>
                                    <div className="flex-1">
                                        <CardHeader>
                                            <CardTitle className="text-lg">{item.title}</CardTitle>
                                            <p className="text-xs text-muted-foreground">{new Date(item.created_at).toLocaleDateString()}</p>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="line-clamp-2 text-sm text-muted-foreground">{item.content}</p>
                                        </CardContent>
                                    </div>
                                </Card>
                            ))}
                            {news.length === 0 && <p className="text-muted-foreground col-span-full text-center">Belum ada berita terbaru.</p>}
                        </div>
                    </TabsContent>

                    {/* Tab: Kontak */}
                    <TabsContent value="contact">
                        <div className="max-w-2xl mx-auto text-center space-y-8 py-8">
                            <h2 className="text-2xl font-bold">Hubungi Kami</h2>
                            <div className="grid sm:grid-cols-3 gap-8">
                                <div className="flex flex-col items-center gap-3">
                                    <div className="p-4 bg-primary/10 rounded-full text-primary">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Email</h3>
                                        <p className="text-sm text-muted-foreground">contact@{organization.slug}.univ.ac.id</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <div className="p-4 bg-primary/10 rounded-full text-primary">
                                        <Globe className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Website</h3>
                                        <p className="text-sm text-muted-foreground">www.{organization.slug}.org</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center gap-3">
                                    <div className="p-4 bg-primary/10 rounded-full text-primary">
                                        <Instagram className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Instagram</h3>
                                        <p className="text-sm text-muted-foreground">@{organization.slug}_official</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
