import { Backend } from "@/backend"
import { notFound, redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { KasWeb3Form } from "@/components/finance/kas-web3-form"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/shared/ui/table"
import { Badge } from "@/components/shared/ui/badge"

export default async function FinancePage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const user = await Backend.auth.getUser()

    if (!user) {
        redirect("/auth/login")
    }

    const organization = await Backend.organizations.getBySlug(slug)

    if (!organization) {
        notFound()
    }

    // Fetch Finance Data
    const ledger = await Backend.finance.getLedger(organization.id)
    const transactions = await Backend.finance.listTransactions(organization.id)

    return (
        <div className="min-h-screen bg-muted/30 p-4 lg:p-8">
            <div className="container mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold">Keuangan: {organization.name}</h1>
                    <p className="text-muted-foreground">Kelola transparanasi keuangan dan iuran.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Overview Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Saldo Saat Ini</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold text-primary">
                                {new Intl.NumberFormat("id-ID", { style: "currency", currency: ledger?.currency || "IDR" }).format(ledger?.balance || 0)}
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                                Ledger: {ledger?.name || "N/A"}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Pay Dues Card */}
                    <KasWeb3Form
                        orgId={organization.id}
                        orgSlug={organization.slug}
                        organizationName={organization.name}
                    />
                </div>

                {/* Transaction History */}
                <Card>
                    <CardHeader>
                        <CardTitle>Riwayat Transaksi</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Tanggal</TableHead>
                                    <TableHead>Keterangan</TableHead>
                                    <TableHead>Tipe</TableHead>
                                    <TableHead>Sumber</TableHead>
                                    <TableHead className="text-right">Jumlah</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center text-muted-foreground">
                                            Belum ada transaksi
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    transactions.map((tx) => (
                                        <TableRow key={tx.id}>
                                            <TableCell>{new Date(tx.occurred_at).toLocaleDateString("id-ID")}</TableCell>
                                            <TableCell>{tx.description}</TableCell>
                                            <TableCell>
                                                <Badge variant={tx.type === 'income' ? 'default' : 'destructive'}>
                                                    {tx.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{tx.source}</Badge>
                                            </TableCell>
                                            <TableCell className={`text-right font-medium ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                                {tx.type === 'income' ? '+' : '-'} {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(tx.amount)}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
