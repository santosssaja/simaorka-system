import { Organization } from "../interfaces/types"
import { OrganizationRepository } from "../interfaces/repositories"

const API_URL = process.env.API_URL || "http://localhost:8000"

export class ServerOrganizationRepository implements OrganizationRepository {
    async getById(id: string): Promise<Organization | null> {
        try {
            const res = await fetch(`${API_URL}/organizations/${id}`)
            if (!res.ok) return null
            return await res.json()
        } catch (error) {
            console.error("Failed to fetch organization", error)
            return null
        }
    }

    async list(): Promise<Organization[]> {
        try {
            const res = await fetch(`${API_URL}/organizations`)
            if (!res.ok) return []
            return await res.json()
        } catch (error) {
            console.error("Failed to list organizations", error)
            return []
        }
    }

    async create(org: Omit<Organization, "id">): Promise<Organization> {
        const res = await fetch(`${API_URL}/organizations`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(org),
        })
        if (!res.ok) throw new Error("Failed to create organization")
        return await res.json()
    }
}
