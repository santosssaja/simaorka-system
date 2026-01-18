"use client"

import { use } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { useFinanceLedger, useFinanceTransactions } from "@/data/queries"
import {
    Wallet, Plus, TrendingUp, TrendingDown, Download,
    ArrowUpRight, ArrowDownRight, Loader2
} from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { FinanceTransaction } from "@/data/provider/types"

export default function FinancePage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: ledger, isLoading: ledgerLoading } = useFinanceLedger(orgId)
    const { data: transactions = [], isLoading: txLoading } = useFinanceTransactions(orgId)

    const isLoading = ledgerLoading || txLoading

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(amount)
    }

    const totalIncome = transactions
        .filter((t: FinanceTransaction) => t.type === "income")
        .reduce((sum: number, t: FinanceTransaction) => sum + t.amount, 0)

    const totalExpense = transactions
        .filter((t: FinanceTransaction) => t.type === "expense")
        .reduce((sum: number, t: FinanceTransaction) => sum + t.amount, 0)

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Keuangan"
                description="Kelola keuangan organisasi dengan transparan"
                actions={
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Export
                        </Button>
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Tambah Transaksi
                        </Button>
                    </div>
                }
            />

            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : (
                <>
                    {/* Summary Cards */}
                    <div className="grid sm:grid-cols-3 gap-4">
                        <Card className="bg-gradient-to-br from-primary to-purple-600 text-white border-none">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-white/80">Saldo Saat Ini</p>
                                        <p className="text-2xl font-bold mt-1">
                                            {formatCurrency(ledger?.balance || 0)}
                                        </p>
                                    </div>
                                    <Wallet className="h-8 w-8 text-white/50" />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Total Pemasukan</p>
                                        <p className="text-2xl font-bold text-green-600 mt-1">
                                            {formatCurrency(totalIncome)}
                                        </p>
                                    </div>
                                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                                        <TrendingUp className="h-5 w-5 text-green-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Total Pengeluaran</p>
                                        <p className="text-2xl font-bold text-red-600 mt-1">
                                            {formatCurrency(totalExpense)}
                                        </p>
                                    </div>
                                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                                        <TrendingDown className="h-5 w-5 text-red-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Transaction List */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Riwayat Transaksi</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {transactions.length === 0 ? (
                                <div className="text-center py-8 text-muted-foreground">
                                    <Wallet className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Belum ada transaksi tercatat.</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {transactions.map((tx: FinanceTransaction) => (
                                        <div
                                            key={tx.id}
                                            className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                                        >
                                            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${tx.type === "income" ? "bg-green-100" : "bg-red-100"
                                                }`}>
                                                {tx.type === "income" ? (
                                                    <ArrowUpRight className="h-5 w-5 text-green-600" />
                                                ) : (
                                                    <ArrowDownRight className="h-5 w-5 text-red-600" />
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium truncate">{tx.description || tx.category}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {format(new Date(tx.occurred_at), "dd MMM yyyy", { locale: idLocale })}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className={`font-semibold ${tx.type === "income" ? "text-green-600" : "text-red-600"
                                                    }`}>
                                                    {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                                                </p>
                                                <Badge variant="secondary" className="text-xs">
                                                    {tx.category}
                                                </Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </>
            )}
        </div>
    )
}
