import { Backend } from "@/backend"
import { notFound, redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { MessageSquare, Plus, User } from "lucide-react"
import Link from "next/link"

export default async function DiscussionsPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const user = await Backend.auth.getUser()

    if (!user) {
        redirect("/auth/login")
    }

    const organization = await Backend.organizations.getBySlug(slug)

    if (!organization) {
        notFound()
    }

    const threads = await Backend.discussions.listThreads(organization.id)

    return (
        <div className="min-h-screen bg-muted/30 p-4 lg:p-8">
            <div className="container mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold flex items-center gap-2">
                            <MessageSquare className="h-8 w-8" />
                            Diskusi
                        </h1>
                        <p className="text-muted-foreground">Forum diskusi anggota {organization.name}</p>
                    </div>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Buat Topik
                    </Button>
                </div>

                <div className="space-y-4">
                    {threads.length === 0 ? (
                        <Card><CardContent className="p-8 text-center text-muted-foreground">Belum ada diskusi.</CardContent></Card>
                    ) : (
                        threads.map(thread => (
                            <Link key={thread.id} href={`/org/${slug}/discussions/${thread.id}`} className="block">
                                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                                    <CardHeader className="flex flex-row items-start justify-between pb-2">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                {thread.is_pinned && <Badge variant="secondary">Pinned</Badge>}
                                                <CardTitle className="text-xl">{thread.title}</CardTitle>
                                            </div>
                                            <CardDescription className="line-clamp-2">{thread.content}</CardDescription>
                                        </div>
                                        <div className="text-right text-sm text-muted-foreground">
                                            {new Date(thread.updated_at).toLocaleDateString()}
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center justify-between text-sm text-muted-foreground mt-2">
                                            <div className="flex items-center gap-2">
                                                <User className="h-4 w-4" />
                                                <span>{thread.author_name}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <MessageSquare className="h-4 w-4" />
                                                <span>{thread.reply_count} balasan</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}
