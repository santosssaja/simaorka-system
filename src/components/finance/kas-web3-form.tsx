"use client"

import { useState } from "react"
import { useToast } from "@/components/shared/ui/use-toast"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Loader2, ExternalLink } from "lucide-react"
import { connectWallet } from "@/web3/wallet"
import { payDues } from "@/web3/simaorka-dues"
import { createClient } from "@/lib/supabase/client"

interface KasWeb3FormProps {
    orgId: string // UUID
    orgSlug: string
    organizationName: string
}

export function KasWeb3Form({ orgId, organizationName }: KasWeb3FormProps) {
    const [amount, setAmount] = useState("")
    const [loading, setLoading] = useState(false)
    const [txHash, setTxHash] = useState<string | null>(null)
    const { toast } = useToast()
    const supabase = createClient()

    const handlePay = async () => {
        if (!amount || isNaN(Number(amount))) {
            toast({ title: "Error", description: "Masukkan jumlah yang valid", variant: "destructive" })
            return
        }

        setLoading(true)
        setTxHash(null)

        try {
            // 1. Connect Wallet
            const { signer, address } = await connectWallet()

            if (!signer) {
                toast({ title: "Error", description: "Gagal menghubungkan wallet. Pastikan MetaMask terinstall.", variant: "destructive" })
                return
            }

            // 2. Execute Transaction
            // Ref string for backend matching: "web3-dues-{timestamp}"
            const ref = `web3-dues-${Date.now()}`
            const tx = await payDues(signer, orgId, amount, ref)

            toast({ title: "Transaksi Terkirim", description: "Menunggu konfirmasi blockchain..." })

            await tx.wait()

            setTxHash(tx.hash)

            // 3. Record to Backend (Dummy/Supabase)
            // Note: In real app, backend listens to events. Here we push manually for instant UI update.
            // Using a server action would be better, but we'll use client-side insert for now or just notify
            toast({ title: "Pembayaran Berhasil!", description: `Hash: ${tx.hash.substring(0, 10)}...` })

            // Optional: Call functionality to save to DB if needed immediately

        } catch (error: any) {
            console.error(error)
            toast({
                title: "Gagal",
                description: error.message || "Terjadi kesalahan saat pembayaran",
                variant: "destructive"
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Bayar Kas (Web3)</CardTitle>
                <CardDescription>
                    Kirim dana langsung ke Treasury {organizationName} via Sepolia ETH.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex gap-2">
                    <Input
                        placeholder="Jumlah ETH (ex: 0.01)"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                    <Button onClick={handlePay} disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Kirim"}
                    </Button>
                </div>
                {txHash && (
                    <div className="text-sm bg-muted p-2 rounded flex items-center gap-2">
                        <span className="text-green-600 font-medium">Sukses!</span>
                        <a
                            href={`https://sepolia.etherscan.io/tx/${txHash}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center hover:underline text-blue-500"
                        >
                            Lihat di Etherscan <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
