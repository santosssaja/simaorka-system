// Web3 API Module
import { ethers } from "ethers"
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { WalletInfo, RoleCertificate, WalletState } from "../types"

// --- Constants & ABIs from src/web3 ---
const DUES_CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_DUES_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000"
const ROLE_NFT_ADDRESS = process.env.NEXT_PUBLIC_ROLE_NFT_ADDRESS || "0x0000000000000000000000000000000000000000"

const DUES_ABI = [
    "function payDues(string calldata organizationId, string calldata paymentRef) external payable",
    "event DuesPaid(address indexed payer, string organizationId, uint256 amount, string paymentRef)"
]

const ROLE_ABI = [
    "function balanceOf(address owner) view returns (uint256)",
    "function tokenURI(uint256 tokenId) view returns (string)",
    "function safeMint(address to, string memory uri) public"
]

// --- Interfaces ---
export interface Web3Status {
    enabled: boolean
    network?: string
    contract_address?: string
}

export interface Web3Contract {
    id: string
    name: string
    address: string
    chain: "ethereum" | "sepolia" | "polygon" | "bsc"
    abi?: string
    created_at: string
}

export const web3Api = {
    // ============ Client-Side Actions (MetaMask) ============

    /**
     * Connect to MetaMask wallet
     */
    async connect(): Promise<WalletState> {
        if (typeof window === "undefined" || !(window as any).ethereum) {
            throw new Error("MetaMask not found")
        }

        try {
            const provider = new ethers.BrowserProvider((window as any).ethereum)
            await provider.send("eth_requestAccounts", [])
            const signer = await provider.getSigner()
            const address = await signer.getAddress()
            const network = await provider.getNetwork()

            return {
                address,
                chainId: network.chainId.toString(),
                provider,
                signer
            }
        } catch (error) {
            throw error
        }
    },

    /**
     * Pay dues via Smart Contract
     */
    async payDues(orgId: string, amountEth: string, ref: string, signer: ethers.JsonRpcSigner) {
        if (DUES_CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
            console.warn("Dues Contract address not set")
            throw new Error("Contract not configured")
        }

        const contract = new ethers.Contract(DUES_CONTRACT_ADDRESS, DUES_ABI, signer)
        const tx = await contract.payDues(orgId, ref, {
            value: ethers.parseEther(amountEth)
        })
        return tx
    },

    /**
     * Check if user holds Role NFT (Client-side check)
     */
    async checkRole(address: string, signerOrProvider: ethers.JsonRpcSigner | ethers.BrowserProvider): Promise<boolean> {
        if (ROLE_NFT_ADDRESS === "0x0000000000000000000000000000000000000000") {
            return false
        }

        try {
            const contract = new ethers.Contract(ROLE_NFT_ADDRESS, ROLE_ABI, signerOrProvider)
            const balance = await contract.balanceOf(address)
            return balance > 0
        } catch (e) {
            console.error("Error checking role NFT", e)
            return false
        }
    },


    // ============ Server-Side / API Actions ============

    /**
     * Check if Web3 is enabled
     */
    async getStatus(): Promise<Web3Status> {
        try {
            return await apiCall(apiClient.get<Web3Status>("/web3/status"))
        } catch {
            return { enabled: false }
        }
    },

    /**
     * Get verification nonce for wallet
     */
    async getWalletNonce(address: string): Promise<string> {
        const response = await apiCall(
            apiClient.post<{ nonce: string }>("/web3/wallet/nonce", { address })
        )
        return response.nonce
    },

    /**
     * Verify wallet ownership with signature
     */
    async verifyWallet(address: string, signature: string): Promise<WalletInfo> {
        return apiCall(
            apiClient.post<WalletInfo>("/web3/wallet/verify", { address, signature })
        )
    },

    /**
     * Get current user's verified wallets
     */
    async getMyWallets(): Promise<WalletInfo[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<WalletInfo>>("/web3/wallets/")
        )
        return response.results ? response.results : (response as unknown as WalletInfo[])
    },

    /**
     * Get current user's primary wallet
     */
    async getMyWallet(): Promise<WalletInfo | null> {
        const wallets = await this.getMyWallets()
        return wallets.find((w) => w.is_verified) || null
    },

    /**
     * Set wallet as primary
     */
    async setPrimaryWallet(walletId: string): Promise<WalletInfo> {
        return apiCall(apiClient.post<WalletInfo>(`/web3/wallets/${walletId}/set_primary/`))
    },

    /**
     * Get user's role certificates (NFTs)
     */
    async getMyCertificates(): Promise<RoleCertificate[]> {
        // This would typically be fetched from blockchain or cached in backend
        try {
            return await apiCall(apiClient.get<RoleCertificate[]>("/web3/certificates/"))
        } catch {
            return []
        }
    },

    /**
     * Get voting power for an organization
     */
    async getVotingPower(orgId: string): Promise<number> {
        try {
            const response = await apiCall(
                apiClient.get<{ voting_power: number }>(`/orgs/${orgId}/voting-power`)
            )
            return response.voting_power
        } catch {
            return 0
        }
    },

    /**
     * List registered smart contracts
     */
    async listContracts(): Promise<Web3Contract[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<Web3Contract>>("/web3/contracts/")
        )
        return response.results ? response.results : (response as unknown as Web3Contract[])
    },

    /**
     * Get contract by ID
     */
    async getContract(contractId: string): Promise<Web3Contract | null> {
        try {
            return await apiCall(apiClient.get<Web3Contract>(`/web3/contracts/${contractId}/`))
        } catch {
            return null
        }
    },

    // Role NFT endpoints
    roleNfts: {
        /**
         * List role NFT assignments for org
         */
        async list(orgId: string): Promise<unknown[]> {
            return apiCall(apiClient.get(`/orgs/${orgId}/role-nfts/`))
        },

        /**
         * Record minted Role NFT
         */
        async mint(orgId: string, data: { user_id: string; role: string; tx_hash: string }): Promise<unknown> {
            return apiCall(apiClient.post(`/orgs/${orgId}/role-nfts/mint`, data))
        },

        /**
         * Record revoked Role NFT
         */
        async revoke(orgId: string, data: { user_id: string; tx_hash: string }): Promise<unknown> {
            return apiCall(apiClient.post(`/orgs/${orgId}/role-nfts/revoke`, data))
        },
    },
}

export default web3Api
