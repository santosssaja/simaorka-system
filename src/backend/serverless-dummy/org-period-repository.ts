import { OrgPeriodRepository } from "@/backend/interfaces/repositories"
import { OrgPeriod } from "@/backend/interfaces/types"
import { v4 as uuidv4 } from "uuid"

const PERIODS: OrgPeriod[] = [
    {
        id: "period-1",
        organization_id: "org-1",
        name: "2025/2026",
        start_at: new Date().toISOString(),
        end_at: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString(),
        is_active: true
    }
]

export class DummyOrgPeriodRepository implements OrgPeriodRepository {
    async list(orgId: string): Promise<OrgPeriod[]> {
        return PERIODS.filter(p => p.organization_id === orgId)
    }

    async getActive(orgId: string): Promise<OrgPeriod | null> {
        return PERIODS.find(p => p.organization_id === orgId && p.is_active) || null
    }

    async create(period: Omit<OrgPeriod, "id">): Promise<OrgPeriod> {
        const newPeriod: OrgPeriod = {
            id: uuidv4(),
            ...period
        }
        PERIODS.push(newPeriod)
        return newPeriod
    }
}
