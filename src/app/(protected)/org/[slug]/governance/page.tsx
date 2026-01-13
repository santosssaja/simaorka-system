import { Backend } from "@/backend"
import { notFound, redirect } from "next/navigation"
import { Button } from "@/components/shared/ui/button"
import { Vote as VoteIcon } from "lucide-react"
import { IdentityCard } from "@/components/governance/identity-card"
import { VotingList } from "@/components/governance/voting-list"

export default async function GovernancePage({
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

    // Fetch Governance Data (Mocked/Dummy)
    const votes = await Backend.governance.listVotes(organization.id)

    // Check if user has role (Mock check - in real Web3 we check wallet)
    // For demo, we check DB role
    const members = await Backend.organizations.getMembers(organization.id)
    const membership = members.find(m => m.user_id === user.id)
    const hasRole = !!(membership && membership.roles.length > 0 && membership.roles[0] !== 'MEMBER')

    return (
        <div className="min-h-screen bg-muted/30 p-4 lg:p-8">
            <div className="container mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        Governance: {organization.name}
                    </h1>
                    <p className="text-muted-foreground">Pusat pengambilan keputusan desentralisasi.</p>
                </div>

                {/* Identity / Role Verification Status */}
                <IdentityCard />

                {/* Active Proposals / Votes */}
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <VoteIcon className="h-5 w-5" /> Voting Aktif
                        </h2>
                        <Button variant="outline" size="sm">Buat Proposal</Button>
                    </div>

                    <VotingList votes={votes} userHasRole={hasRole} />
                </div>
            </div>
        </div>
    )
}
