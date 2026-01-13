"use client"

import { useState } from "react"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Wallet, ShieldCheck, Loader2 } from "lucide-react"
import { ethers } from "ethers"

export function Web3Status() {
    const [address, setAddress] = useState<string | null>(null)
    const [isConnecting, setIsConnecting] = useState(false)

    const connectWallet = async () => {
        if (typeof (window as any).ethereum === 'undefined') {
            alert("MetaMask not installed!")
            return
        }

        setIsConnecting(true)
        try {
            const provider = new ethers.BrowserProvider((window as any).ethereum)
            const signer = await provider.getSigner()
            const addr = await signer.getAddress()
            setAddress(addr)
        } catch (e) {
            console.error(e)
        } finally {
            setIsConnecting(false)
        }
    }

    return (
        <div className="flex items-center gap-4 p-4 border rounded-lg bg-muted/20">
            <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900">
                <Wallet className="h-6 w-6 text-blue-600 dark:text-blue-300" />
            </div>
            <div className="flex-1">
                <h3 className="font-medium">Identitas Digital</h3>
                <p className="text-sm text-muted-foreground">Hubungkan wallet untuk verifikasi sertifikat & voting on-chain.</p>
            </div>
            <div>
                {address ? (
                    <div className="flex flex-col items-end gap-1">
                        <Badge variant="outline" className="font-mono">{address.substring(0, 6)}...{address.substring(38)}</Badge>
                        <div className="flex items-center text-xs text-green-600 font-medium">
                            <ShieldCheck className="h-3 w-3 mr-1" /> Terhubung
                        </div>
                    </div>
                ) : (
                    <Button onClick={connectWallet} disabled={isConnecting} variant="outline" size="sm">
                        {isConnecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Hubungkan Wallet
                    </Button>
                )}
            </div>
        </div>
    )
}
