"use client"

import { use } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { useVotes } from "@/data/queries"
import { Vote, Plus, CheckCircle, Clock, XCircle, Loader2, BarChart3 } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { Vote as VoteType } from "@/data/provider/types"

export default function VotesPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: votes = [], isLoading } = useVotes(orgId)

    const activeVotes = votes.filter((v: VoteType) => v.status === "active")
    const draftVotes = votes.filter((v: VoteType) => v.status === "draft")
    const closedVotes = votes.filter((v: VoteType) => v.status === "closed")

    const statusIcons = {
        draft: Clock,
        active: CheckCircle,
        closed: XCircle,
    }

    const statusLabels = {
        draft: "Draft",
        active: "Berlangsung",
        closed: "Selesai",
    }

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Voting & Pemilihan"
                description="Kelola voting dan pemilihan organisasi"
                actions={
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Buat Voting
                    </Button>
                }
            />

            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : votes.length === 0 ? (
                <Card className="p-12 text-center">
                    <Vote className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Belum Ada Voting</h3>
                    <p className="text-muted-foreground mb-4">
                        Buat voting untuk pengambilan keputusan bersama.
                    </p>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Buat Voting
                    </Button>
                </Card>
            ) : (
                <div className="space-y-8">
                    {/* Active Votes */}
                    {activeVotes.length > 0 && (
                        <div>
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <CheckCircle className="h-5 w-5 text-green-500" />
                                Voting Berlangsung
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {activeVotes.map((vote: VoteType) => (
                                    <Card key={vote.id} className="border-green-500/30 bg-green-500/5 hover:shadow-md transition-shadow">
                                        <CardContent className="p-5">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex-1">
                                                    <Badge className="bg-green-500 mb-2">Berlangsung</Badge>
                                                    <h3 className="font-semibold text-lg">{vote.title}</h3>
                                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                                        {vote.description}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground mt-3">
                                                        Berakhir: {format(new Date(vote.end_at), "dd MMM yyyy, HH:mm", { locale: idLocale })}
                                                    </p>
                                                </div>
                                                <Button>Vote</Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Draft Votes */}
                    {draftVotes.length > 0 && (
                        <div>
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Clock className="h-5 w-5 text-yellow-500" />
                                Draft
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {draftVotes.map((vote: VoteType) => (
                                    <Card key={vote.id} className="opacity-70">
                                        <CardContent className="p-5">
                                            <Badge variant="secondary" className="mb-2">Draft</Badge>
                                            <h3 className="font-semibold">{vote.title}</h3>
                                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                                {vote.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Closed Votes */}
                    {closedVotes.length > 0 && (
                        <div>
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <BarChart3 className="h-5 w-5 text-muted-foreground" />
                                Voting Selesai
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {closedVotes.map((vote: VoteType) => (
                                    <Card key={vote.id} className="opacity-70">
                                        <CardContent className="p-5">
                                            <Badge variant="outline" className="mb-2">Selesai</Badge>
                                            <h3 className="font-semibold">{vote.title}</h3>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                Berakhir: {format(new Date(vote.end_at), "dd MMM yyyy", { locale: idLocale })}
                                            </p>
                                            <Button variant="ghost" size="sm" className="mt-2">
                                                Lihat Hasil
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
