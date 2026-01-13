import { Backend } from "@/backend"
import { Input } from "@/components/shared/ui/input"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/shared/ui/card"
import { Search, Filter } from "lucide-react"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"

export const dynamic = "force-dynamic"

export default async function ExplorePage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; category?: string }>
}) {
    const { q, category } = await searchParams
    // Fetch all organizations (in real app, use pagination/search params)
    const allOrgs = await Backend.organizations.list()

    // Client-side filtering simulation (since dummy backend might not support specialized search)
    const filteredOrgs = allOrgs.filter(org => {
        const matchesSearch = q ? org.name.toLowerCase().includes(q.toLowerCase()) : true
        // const matchesCategory = category ? org.category === category : true // Assuming category exists in type
        return matchesSearch
    })

    const categories = ["Semua", "Akademik", "Seni", "Olahraga", "Sosial", "Keagamaan"]

    return (
        <div className="min-h-screen bg-muted/10 pb-20">
            {/* Sticky Header with Search & Filter */}
            <div className="sticky top-16 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b py-4">
                <div className="container px-4 md:px-6 space-y-4">
                    <div className="flex items-center gap-2">
                        <h1 className="text-2xl font-bold mr-4 hidden md:block">Eksplor</h1>
                        <div className="relative flex-1 max-w-lg">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Cari organisasi..."
                                className="pl-8 bg-muted/50"
                                defaultValue={q}
                            />
                        </div>
                        <Button variant="outline" size="icon">
                            <Filter className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Filter Chips */}
                    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {categories.map(cat => (
                            <Button key={cat} variant={cat === "Semua" ? "default" : "outline"} size="sm" className="rounded-full">
                                {cat}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="container px-4 md:px-6 py-8">
                {filteredOrgs.length === 0 ? (
                    <div className="text-center py-20 text-muted-foreground">
                        <p>Belum ada organisasi yang sesuai filter.</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredOrgs.map(org => (
                            <Card key={org.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader className="flex flex-row items-center gap-4">
                                    <Avatar className="h-12 w-12 border">
                                        <AvatarImage src={org.logo_url} />
                                        <AvatarFallback>{org.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <CardTitle className="text-lg">{org.name}</CardTitle>
                                        <div className="flex gap-2 mt-1">
                                            <Badge variant="secondary" className="text-[10px]">Open Member</Badge>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="line-clamp-3">
                                        {org.description || "Deskripsi belum ditambahkan."}
                                    </CardDescription>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full" asChild>
                                        <Link href={`/org/${org.slug}`}>Lihat Detail</Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
