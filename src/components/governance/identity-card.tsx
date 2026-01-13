"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { CheckCircle, Lock, Wallet, Loader2 } from "lucide-react"
import { connectWallet } from "@/web3/wallet"
import { checkRoleConfig } from "@/web3/simaorka-role"

export function IdentityCard() {
    const [status, setStatus] = useState<'unchecked' | 'loading' | 'connected' | 'verified' | 'failed'>('unchecked')
    const [address, setAddress] = useState<string | null>(null)
    const [hasRole, setHasRole] = useState(false)

    const handleConnect = async () => {
        setStatus('loading')
        try {
            const wallet = await connectWallet()
            if (wallet.address) {
                setAddress(wallet.address)
                setStatus('connected')

                // Check Role
                if (wallet.provider) {
                    const has = await checkRoleConfig(wallet.provider, wallet.address)
                    setHasRole(has)
                    setStatus(has ? 'verified' : 'connected') // If has role, verified. If not, just connected.
                }
            }
        } catch (e) {
            console.error(e)
            setStatus('failed')
        }
    }

    return (
        <Card className={`border-l-4 ${hasRole ? "border-l-green-600" : "border-l-orange-500"}`}>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Wallet className="h-5 w-5" /> Status Identitas Web3
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-4">
                    {status === 'unchecked' || status === 'failed' ? (
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">Hubungkan wallet untuk verifikasi SBT.</p>
                            <Button onClick={handleConnect} size="sm">Hubungkan Wallet</Button>
                        </div>
                    ) : status === 'loading' ? (
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-4 w-4 animate-spin" /> Memeriksa Blockchain...
                        </div>
                    ) : hasRole ? (
                        <div className="flex items-center gap-2 text-green-600 font-semibold bg-green-50 px-3 py-2 rounded-md">
                            <CheckCircle className="h-5 w-5" />
                            Terverifikasi: Soulbound Token (SBT) Terdeteksi
                        </div>
                    ) : (
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2 text-orange-600 bg-orange-50 px-3 py-2 rounded-md flex-1">
                                <Lock className="h-4 w-4" />
                                <span>Wallet Terhubung ({address?.substring(0, 6)}...), tapi tidak memiliki Role NFT.</span>
                            </div>
                        </div>
                    )}

                    <p className="text-xs text-muted-foreground mt-1">
                        Hak suara dan akses proposal ditentukan oleh kepemilikan token identitas (SBT) di jaringan Sepolia.
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
