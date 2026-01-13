import { FinanceRepository } from "@/backend/interfaces/repositories"
import { FinanceLedger, FinanceTransaction } from "@/backend/interfaces/types"
import { v4 as uuidv4 } from "uuid"

const LEDGERS: FinanceLedger[] = [
    {
        id: "ledger-1",
        organization_id: "org-1",
        name: "Kas Umum",
        currency: "IDR",
        balance: 1500000
    }
]

const TRANSACTIONS: FinanceTransaction[] = [
    {
        id: "tx-1",
        ledger_id: "ledger-1",
        type: "income",
        amount: 500000,
        description: "Iuran Anggota Januari",
        occurred_at: new Date().toISOString(),
        visibility: "members_only",
        source: "manual"
    }
]

export class DummyFinanceRepository implements FinanceRepository {
    async getLedger(orgId: string): Promise<FinanceLedger | null> {
        return LEDGERS.find(l => l.organization_id === orgId) || null
    }

    async listTransactions(orgId: string): Promise<FinanceTransaction[]> {
        const ledger = LEDGERS.find(l => l.organization_id === orgId)
        if (!ledger) return []
        return TRANSACTIONS.filter(t => t.ledger_id === ledger.id)
    }

    async createTransaction(tx: Omit<FinanceTransaction, "id" | "occurred_at">): Promise<FinanceTransaction> {
        const newTx: FinanceTransaction = {
            id: uuidv4(),
            occurred_at: new Date().toISOString(),
            ...tx
        }
        TRANSACTIONS.push(newTx)
        return newTx
    }
}
