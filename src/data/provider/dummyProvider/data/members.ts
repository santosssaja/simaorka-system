// Dummy Data - Members
import type { OrganizationMember } from "../../types"
import { mockUser, mockUsers } from "./users"

export const mockMembers: OrganizationMember[] = [
    {
        id: "member-1",
        organization_id: "org-1",
        user_id: "user-1",
        user: mockUser,
        status: "active",
        roles: ["member"],
        position: "Anggota",
        joined_at: "2024-06-01T00:00:00Z",
    },
    {
        id: "member-2",
        organization_id: "org-1",
        user_id: "user-2",
        user: mockUsers[1],
        status: "active",
        roles: ["admin", "member"],
        position: "Ketua Umum",
        joined_at: "2024-01-01T00:00:00Z",
    },
    {
        id: "member-3",
        organization_id: "org-1",
        user_id: "user-3",
        user: mockUsers[2],
        status: "active",
        roles: ["member"],
        position: "Sekretaris",
        joined_at: "2024-01-01T00:00:00Z",
    },
    {
        id: "member-4",
        organization_id: "org-1",
        user_id: "user-4",
        user: mockUsers[3],
        status: "active",
        roles: ["member"],
        position: "Bendahara",
        joined_at: "2024-01-01T00:00:00Z",
    },
    // BEM members
    {
        id: "member-5",
        organization_id: "org-2",
        user_id: "user-2",
        user: mockUsers[1],
        status: "active",
        roles: ["admin", "member"],
        position: "Ketua BEM",
        joined_at: "2024-01-01T00:00:00Z",
    },
]

export function getMembersByOrgId(orgId: string): OrganizationMember[] {
    return mockMembers.filter((m) => m.organization_id === orgId)
}
