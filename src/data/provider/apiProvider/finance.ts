// Finance API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { FinanceLedger, FinanceTransaction } from "../types"

export interface FinanceSummary {
    total_income: number
    total_expense: number
    balance: number
    transaction_count: number
}

export const financeApi = {
    /**
     * Get organization ledger
     */
    async getLedger(orgId: string): Promise<FinanceLedger | null> {
        try {
            return await apiCall(apiClient.get<FinanceLedger>(`/orgs/${orgId}/finance/summary`))
        } catch {
            return null
        }
    },

    /**
     * Get finance summary
     */
    async getSummary(orgId: string): Promise<FinanceSummary | null> {
        try {
            return await apiCall(apiClient.get<FinanceSummary>(`/orgs/${orgId}/finance/summary`))
        } catch {
            return null
        }
    },

    /**
     * List transactions
     */
    async listTransactions(orgId: string): Promise<FinanceTransaction[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<FinanceTransaction>>(`/transactions/?organization=${orgId}`)
        )
        return response.results ? response.results : (response as unknown as FinanceTransaction[])
    },

    /**
     * Get transaction by ID
     */
    async getTransactionById(transactionId: string): Promise<FinanceTransaction | null> {
        try {
            return await apiCall(
                apiClient.get<FinanceTransaction>(`/transactions/${transactionId}/`)
            )
        } catch {
            return null
        }
    },

    /**
     * Create transaction
     */
    async createTransaction(
        orgId: string,
        data: Omit<FinanceTransaction, "id" | "created_by">
    ): Promise<FinanceTransaction> {
        return apiCall(
            apiClient.post<FinanceTransaction>("/transactions/", {
                organization: orgId,
                ...data,
            })
        )
    },

    /**
     * Update transaction
     */
    async updateTransaction(
        transactionId: string,
        data: Partial<FinanceTransaction>
    ): Promise<FinanceTransaction> {
        return apiCall(apiClient.patch<FinanceTransaction>(`/transactions/${transactionId}/`, data))
    },

    /**
     * Delete transaction
     */
    async deleteTransaction(transactionId: string): Promise<void> {
        await apiClient.delete(`/transactions/${transactionId}/`)
    },

    /**
     * Upload attachment
     */
    async uploadAttachment(file: File): Promise<{ url: string }> {
        const formData = new FormData()
        formData.append("file", file)
        return apiCall(
            apiClient.post<{ url: string }>("/uploads/finance-attachment/", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
        )
    },

    // Web3 finance endpoints
    web3: {
        /**
         * Get my Web3 payments
         */
        async getMyPayments(orgId: string): Promise<unknown[]> {
            return apiCall(apiClient.get(`/orgs/${orgId}/finance/web3/my-payments`))
        },

        /**
         * Get org Web3 payments (admin)
         */
        async getPayments(orgId: string): Promise<unknown[]> {
            return apiCall(apiClient.get(`/orgs/${orgId}/finance/web3/payments`))
        },

        /**
         * Submit Web3 payment
         */
        async submitPayment(
            orgId: string,
            data: { tx_hash: string; amount: number; token: string }
        ): Promise<unknown> {
            return apiCall(apiClient.post(`/orgs/${orgId}/finance/web3/submit`, data))
        },

        /**
         * Verify Web3 payment
         */
        async verifyPayment(orgId: string, paymentId: string): Promise<unknown> {
            return apiCall(apiClient.post(`/orgs/${orgId}/finance/web3/verify/${paymentId}`))
        },
    },

    // Public finance endpoints
    public: {
        /**
         * Get public financial data (if org allows)
         */
        async getPublicData(slug: string): Promise<unknown> {
            return apiCall(apiClient.get(`/organizations/${slug}/finance/public`))
        },

        /**
         * Get public transactions
         */
        async getPublicTransactions(slug: string): Promise<unknown[]> {
            return apiCall(apiClient.get(`/organizations/${slug}/finance/public/transactions`))
        },
    },
}

export default financeApi
