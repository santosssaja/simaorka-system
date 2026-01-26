"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/shared/ui/button"
import { useConnectWallet } from "@/data/queries"
import { Wallet, Loader2, AlertCircle } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/shared/ui/dropdown-menu"
import { Badge } from "@/components/shared/ui/badge"

export function WalletConnect() {
    const connectWalletMutation = useConnectWallet()
    const [address, setAddress] = useState<string | null>(null)

    // Check if previously connected (optional, but good UX)
    // For now, simpler implementation: just button to connect

    const handleConnect = async () => {
        try {
            const walletState = await connectWalletMutation.mutateAsync()
            setAddress(walletState.address)
        } catch (error) {
            console.error("Failed to connect wallet", error)
        }
    }

    const handleDisconnect = () => {
        setAddress(null)
        // Note: We can't actually disconnect from MetaMask side, 
        // but we can clear our local state.
    }

    const formatAddress = (addr: string) => {
        return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`
    }

    if (address) {
        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                        <Wallet className="h-4 w-4" />
                        <span>{formatAddress(address)}</span>
                        <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-[10px]">ETH</Badge>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Wallet Connected</DropdownMenuLabel>
                    <DropdownMenuItem className="text-xs font-mono text-muted-foreground">
                        {address}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleDisconnect} className="text-red-600 focus:text-red-600">
                        Disconnect
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        )
    }

    return (
        <Button
            onClick={handleConnect}
            disabled={connectWalletMutation.isPending}
            variant="outline"
            className="gap-2"
        >
            {connectWalletMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
                <Wallet className="h-4 w-4" />
            )}
            {connectWalletMutation.isPending ? "Connecting..." : "Connect Wallet"}
        </Button>
    )
}
