import { Web3Repository } from "@/backend/interfaces/repositories"
import { Web3Payment } from "@/backend/interfaces/types"
import { v4 as uuidv4 } from "uuid"

export class DummyWeb3Repository implements Web3Repository {
    async generateNonce(address: string): Promise<string> {
        return `nonce-${uuidv4()}`
    }

    async verifyWallet(address: string, signature: string): Promise<boolean> {
        // Dummy always true for now
        return true
    }

    async recordPayment(payment: Omit<Web3Payment, "id" | "status">): Promise<Web3Payment> {
        const newPayment: Web3Payment = {
            id: uuidv4(),
            status: "pending",
            ...payment
        }
        return newPayment
    }
}
