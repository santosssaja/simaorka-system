import { GovernanceRepository } from "@/backend/interfaces/repositories"
import { Vote } from "@/backend/interfaces/types"
import { v4 as uuidv4 } from "uuid"

const VOTES: Vote[] = [
    {
        id: "vote-1",
        organization_id: "org-1",
        title: "Pemilihan Ketua Panitia Dies Natalis",
        description: "Voting untuk memilih ketua panitia acara tahunan.",
        start_at: new Date().toISOString(),
        end_at: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString(),
        status: "active",
        options: [
            { id: "opt-1", label: "Budi Santoso" },
            { id: "opt-2", label: "Siti Aminah" }
        ],
        results: { "opt-1": 10, "opt-2": 5 }
    }
]

export class DummyGovernanceRepository implements GovernanceRepository {
    async listVotes(orgId: string): Promise<Vote[]> {
        return VOTES.filter(v => v.organization_id === orgId)
    }

    async getVote(id: string): Promise<Vote | null> {
        return VOTES.find(v => v.id === id) || null
    }

    async createVote(vote: Omit<Vote, "id">): Promise<Vote> {
        const newVote: Vote = {
            id: uuidv4(),
            ...vote
        }
        VOTES.push(newVote)
        return newVote
    }

    async castVote(voteId: string, choice: string): Promise<void> {
        const vote = VOTES.find(v => v.id === voteId)
        if (vote && vote.results) {
            vote.results[choice] = (vote.results[choice] || 0) + 1
        }
    }
}
