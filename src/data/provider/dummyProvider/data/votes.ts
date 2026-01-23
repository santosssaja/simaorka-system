// Dummy data for votes
import type { Vote, VoteOption } from "../../types"

export const mockVotes: Vote[] = [
    {
        id: "vote-1",
        organization_id: "org-hmif",
        title: "Pemilihan Tema Hackathon 2026",
        description: "Voting untuk menentukan tema utama Hackathon HMIF 2026. Silakan pilih satu dari opsi berikut.",
        start_at: "2026-01-20T00:00:00Z",
        end_at: "2026-01-27T23:59:59Z",
        status: "active",
        options: [
            { id: "opt-1a", label: "AI/Machine Learning" },
            { id: "opt-1b", label: "Sustainable Technology" },
            { id: "opt-1c", label: "FinTech & Blockchain" },
            { id: "opt-1d", label: "Health Tech" },
        ],
        results: {
            "opt-1a": 45,
            "opt-1b": 32,
            "opt-1c": 28,
            "opt-1d": 15,
        },
        my_vote: "opt-1a",
    },
    {
        id: "vote-2",
        organization_id: "org-hmif",
        title: "Lokasi Gathering HMIF",
        description: "Tentukan lokasi untuk gathering tahunan HMIF.",
        start_at: "2026-01-15T00:00:00Z",
        end_at: "2026-01-19T23:59:59Z",
        status: "completed",
        options: [
            { id: "opt-2a", label: "Pantai Ancol" },
            { id: "opt-2b", label: "Taman Mini Indonesia" },
            { id: "opt-2c", label: "Dufan" },
        ],
        results: {
            "opt-2a": 25,
            "opt-2b": 40,
            "opt-2c": 55,
        },
    },
    {
        id: "vote-3",
        organization_id: "org-bem",
        title: "Pemilihan Ketua BEM 2026-2027",
        description: "Voting untuk memilih Ketua BEM periode 2026-2027. Pemilihan bersifat rahasia.",
        start_at: "2026-02-01T00:00:00Z",
        end_at: "2026-02-07T23:59:59Z",
        status: "draft",
        options: [
            { id: "opt-3a", label: "Andi Wijaya (Calon 1)" },
            { id: "opt-3b", label: "Rina Putri (Calon 2)" },
            { id: "opt-3c", label: "Abstain" },
        ],
    },
    {
        id: "vote-4",
        organization_id: "org-robotika",
        title: "Pengadaan Komponen Baru",
        description: "Alokasi dana untuk pengadaan komponen robot tahun ini.",
        start_at: "2026-01-18T00:00:00Z",
        end_at: "2026-01-25T23:59:59Z",
        status: "active",
        options: [
            { id: "opt-4a", label: "Fokus ke Sensor (Lidar, Camera)" },
            { id: "opt-4b", label: "Fokus ke Motor & Aktuator" },
            { id: "opt-4c", label: "Balance Keduanya" },
        ],
        results: {
            "opt-4a": 8,
            "opt-4b": 5,
            "opt-4c": 12,
        },
    },
    {
        id: "vote-5",
        organization_id: "org-hmif",
        title: "Format Rapat Rutin",
        description: "Pilih format yang diinginkan untuk rapat rutin HMIF.",
        start_at: "2025-12-01T00:00:00Z",
        end_at: "2025-12-07T23:59:59Z",
        status: "closed",
        options: [
            { id: "opt-5a", label: "Offline Only" },
            { id: "opt-5b", label: "Online Only" },
            { id: "opt-5c", label: "Hybrid" },
        ],
        results: {
            "opt-5a": 10,
            "opt-5b": 15,
            "opt-5c": 45,
        },
    },
]

// Helper functions
export function getVotesByOrgId(orgId: string): Vote[] {
    return mockVotes.filter((v) => v.organization_id === orgId)
}

export function getVoteById(id: string): Vote | undefined {
    return mockVotes.find((v) => v.id === id)
}

export function getActiveVotes(orgId: string): Vote[] {
    return mockVotes.filter((v) => v.organization_id === orgId && v.status === "active")
}

export function castVote(voteId: string, optionId: string): void {
    const vote = mockVotes.find((v) => v.id === voteId)
    if (vote && vote.status === "active") {
        vote.my_vote = optionId
        if (!vote.results) vote.results = {}
        vote.results[optionId] = (vote.results[optionId] || 0) + 1
    }
}
