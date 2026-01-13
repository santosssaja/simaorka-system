"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { useToast } from "@/components/shared/ui/use-toast"
import { Vote } from "@/backend/interfaces/types"
import { Vote as VoteIcon } from "lucide-react"

interface VotingListProps {
    votes: Vote[]
    userHasRole: boolean // Initial check from server, but verify on client too if needed
}

export function VotingList({ votes, userHasRole }: VotingListProps) {
    const { toast } = useToast()
    const [votingId, setVotingId] = useState<string | null>(null)

    const handleVote = async (voteId: string, optionId: string) => {
        if (!userHasRole) {
            toast({ title: "Akses Ditolak", description: "Anda memerlukan Role NFT untuk memberikan suara.", variant: "destructive" })
            return
        }

        setVotingId(voteId)

        // Mock Voting Process
        try {
            // In real app, call Smart Contract here
            await new Promise(r => setTimeout(r, 2000))

            toast({ title: "Suara Tercatat!", description: "Voting Anda telah disimpan di blockchain." })
        } catch (e) {
            toast({ title: "Gagal", description: "Gagal mengirim suara.", variant: "destructive" })
        } finally {
            setVotingId(null)
        }
    }

    if (votes.length === 0) {
        return <Card><CardContent className="p-8 text-center text-muted-foreground">Tidak ada voting aktif.</CardContent></Card>
    }

    return (
        <div className="grid gap-4">
            {votes.map(vote => (
                <Card key={vote.id}>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <CardTitle>{vote.title}</CardTitle>
                            <Badge variant={vote.status === 'active' ? 'default' : 'secondary'}>
                                {vote.status}
                            </Badge>
                        </div>
                        <CardDescription>Berakhir pada: {new Date(vote.end_at).toLocaleDateString()}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="mb-4">{vote.description}</p>
                        <div className="space-y-2">
                            {vote.options.map(opt => (
                                <div
                                    key={opt.id}
                                    className="flex justify-between items-center p-3 border rounded hover:bg-muted/50 transition-colors"
                                >
                                    <span>{opt.label}</span>
                                    <Button
                                        size="sm"
                                        variant="secondary"
                                        disabled={!userHasRole || vote.status !== 'active' || votingId === vote.id}
                                        onClick={() => handleVote(vote.id, opt.id)}
                                    >
                                        {votingId === vote.id ? "Sending..." : "Vote"}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                    <CardFooter className="bg-muted/30 text-xs text-muted-foreground flex gap-4">
                        <span>Total Suara: {Object.values(vote.results || {}).reduce((a, b) => a + b, 0)}</span>
                        {/* Mock contract address */}
                        <span>Smart Contract: 0x...</span>
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}
