import { ethers } from "ethers"

export interface WalletState {
    address: string | null
    chainId: string | null
    provider: ethers.BrowserProvider | null
    signer: ethers.JsonRpcSigner | null
}

export const connectWallet = async (): Promise<WalletState> => {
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
}
