import { Organization } from "../interfaces/types"
import { OrganizationRepository } from "../interfaces/repositories"

const organizationData: Record<string, Organization> = {
    "1": {
        id: "1",
        name: "Robotika UGM",
        description: "Komunitas robotika terbesar di kampus",
        category: "Teknologi",
        memberCount: 45,
        image: "/futuristic-helper-robot.png",
        vision: "Menjadi wadah pengembangan teknologi robotika terbaik di kampus",
        mission: "Mengembangkan kemampuan mahasiswa dalam bidang robotika",
        email: "robotika@university.ac.id",
        phone: "081234567890",
        location: "Lab Robotika",
        established: "2018",
        members: [],
        upcomingEvents: []
    },
    "2": {
        id: "2",
        name: "BEM Fakultas Teknik",
        description: "Badan Eksekutif Mahasiswa Fakultas Teknik",
        category: "BEM",
        memberCount: 120,
        image: "/interconnected-network.png",
        vision: "Mewujudkan BEM FT yang aspiratif",
        mission: "Menampung aspirasi mahasiswa",
        email: "bem@university.ac.id",
        phone: "081234567891",
        location: "Gedung PKM Lt. 1",
        established: "2010",
        members: [],
        upcomingEvents: []
    },
}

export class DummyOrganizationRepository implements OrganizationRepository {
    async getById(id: string): Promise<Organization | null> {
        return organizationData[id] || null
    }

    async list(): Promise<Organization[]> {
        return Object.values(organizationData)
    }

    async create(org: Omit<Organization, "id">): Promise<Organization> {
        const newId = (Object.keys(organizationData).length + 1).toString()
        const newOrg = { ...org, id: newId }
        organizationData[newId] = newOrg
        return newOrg
    }
}
