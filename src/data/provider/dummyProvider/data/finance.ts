// Dummy Data - Finance
import type { FinanceLedger, FinanceTransaction } from "../../types"

export const mockLedgers: Record<string, FinanceLedger> = {
    "org-1": {
        id: "ledger-1",
        organization_id: "org-1",
        name: "Kas Utama HIMTI",
        currency: "IDR",
        balance: 5750000,
    },
    "org-2": {
        id: "ledger-2",
        organization_id: "org-2",
        name: "Kas BEM",
        currency: "IDR",
        balance: 12500000,
    },
    "org-3": {
        id: "ledger-3",
        organization_id: "org-3",
        name: "Kas Robotika",
        currency: "IDR",
        balance: 3200000,
    },
}

export const mockTransactions: FinanceTransaction[] = [
    // HIMTI transactions
    {
        id: "tx-1",
        ledger_id: "ledger-1",
        type: "income",
        amount: 2500000,
        category: "Iuran Anggota",
        description: "Iuran semester genap - batch 1 (50 anggota)",
        occurred_at: "2026-01-15T00:00:00Z",
    },
    {
        id: "tx-2",
        ledger_id: "ledger-1",
        type: "expense",
        amount: 500000,
        category: "Operasional",
        description: "Pembelian ATK dan perlengkapan sekretariat",
        occurred_at: "2026-01-10T00:00:00Z",
    },
    {
        id: "tx-3",
        ledger_id: "ledger-1",
        type: "expense",
        amount: 250000,
        category: "Konsumsi",
        description: "Snack rapat koordinasi bulanan",
        occurred_at: "2026-01-18T00:00:00Z",
    },
    {
        id: "tx-4",
        ledger_id: "ledger-1",
        type: "income",
        amount: 1000000,
        category: "Sponsorship",
        description: "Dana sponsor dari PT Tech Nusantara",
        occurred_at: "2026-01-05T00:00:00Z",
    },
    {
        id: "tx-5",
        ledger_id: "ledger-1",
        type: "expense",
        amount: 750000,
        category: "Event",
        description: "Biaya venue Workshop ML",
        occurred_at: "2026-01-20T00:00:00Z",
    },
    // BEM transactions
    {
        id: "tx-6",
        ledger_id: "ledger-2",
        type: "income",
        amount: 15000000,
        category: "Dana Kampus",
        description: "Alokasi dana kegiatan dari rektorat",
        occurred_at: "2026-01-01T00:00:00Z",
    },
    {
        id: "tx-7",
        ledger_id: "ledger-2",
        type: "expense",
        amount: 2500000,
        category: "Event",
        description: "Biaya Forum Aspirasi Mahasiswa",
        occurred_at: "2026-01-12T00:00:00Z",
    },
]

export function getLedgerByOrgId(orgId: string): FinanceLedger | undefined {
    return mockLedgers[orgId]
}

export function getTransactionsByLedgerId(ledgerId: string): FinanceTransaction[] {
    return mockTransactions.filter((t) => t.ledger_id === ledgerId)
}
