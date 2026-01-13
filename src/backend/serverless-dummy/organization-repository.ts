import { Organization } from "../interfaces/types"
import { OrganizationRepository } from "../interfaces/repositories"
import { v4 as uuidv4 } from "uuid"

const organizationData: Organization[] = [
    {
        id: "1",
        slug: "robotika",
        name: "Robotika UGM",
        description: "Komunitas robotika terbesar di kampus",
        vision: "Menjadi wadah pengembangan teknologi robotika terbaik di kampus",
        mission: "Mengembangkan kemampuan mahasiswa dalam bidang robotika",
        logo_url: "/futuristic-helper-robot.png",
        contact_email: "robotika@university.ac.id",
        contact_phone: "081234567890",
        is_private: false,
        status: 'active',
        member_count: 45,
        created_at: new Date().toISOString()
    },
    {
        id: "2",
        slug: "bem-ft",
        name: "BEM Fakultas Teknik",
        description: "Badan Eksekutif Mahasiswa Fakultas Teknik",
        vision: "Mewujudkan BEM FT yang aspiratif",
        mission: "Menampung aspirasi mahasiswa",
        logo_url: "/interconnected-network.png",
        contact_email: "bem@university.ac.id",
        contact_phone: "081234567891",
        is_private: false,
        status: 'active',
        member_count: 120,
        created_at: new Date().toISOString()
    },
]

export class DummyOrganizationRepository implements OrganizationRepository {
    async getById(id: string): Promise<Organization | null> {
        return organizationData.find(o => o.id === id) || null
    }

    async getBySlug(slug: string): Promise<Organization | null> {
        return organizationData.find(o => o.slug === slug) || null
    }

    async list(): Promise<Organization[]> {
        return organizationData
    }

    async getMembers(orgId: string): Promise<any[]> {
        // Mock members
        return [
            {
                id: "mem1",
                organization_id: orgId,
                user_id: "user1",
                user: { id: "user1", email: "member@org.com", full_name: "Budi Member", avatar_url: "" },
                status: "active",
                roles: ["member"]
            }
        ]
    }

    async create(org: Omit<Organization, "id" | "created_at" | "slug">): Promise<Organization> {
        const newOrg: Organization = {
            id: uuidv4(),
            created_at: new Date().toISOString(),
            slug: org.name.toLowerCase().replace(/ /g, "-"),
            ...org
        }
        organizationData.push(newOrg)
        return newOrg
    }
}
