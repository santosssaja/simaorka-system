import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container px-4 py-16">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                                <MessageSquare className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-4xl font-bold mb-4">Hubungi Kami</h1>
                            <p className="text-lg text-muted-foreground">
                                Ada pertanyaan atau masukan? Kami siap membantu.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-12">
                            {/* Contact Info */}
                            <div className="space-y-8">
                                <div>
                                    <h2 className="text-2xl font-semibold mb-6">Informasi Kontak</h2>
                                    <div className="space-y-4">
                                        <a
                                            href="mailto:support@simaorka.id"
                                            className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                                <Mail className="w-6 h-6 text-primary" />
                                            </div>
                                            <div>
                                                <p className="font-medium">Email</p>
                                                <p className="text-muted-foreground">support@simaorka.id</p>
                                            </div>
                                        </a>

                                        <a
                                            href="tel:+6281234567890"
                                            className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                                <Phone className="w-6 h-6 text-primary" />
                                            </div>
                                            <div>
                                                <p className="font-medium">Telepon</p>
                                                <p className="text-muted-foreground">+62 812 3456 7890</p>
                                            </div>
                                        </a>

                                        <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50">
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                                <MapPin className="w-6 h-6 text-primary" />
                                            </div>
                                            <div>
                                                <p className="font-medium">Alamat</p>
                                                <p className="text-muted-foreground">Kampus Universitas Indonesia<br />Depok, Jawa Barat</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-purple-500/10 border">
                                    <h3 className="font-semibold mb-2">Jam Operasional</h3>
                                    <p className="text-muted-foreground text-sm">
                                        Senin - Jumat: 09:00 - 17:00 WIB<br />
                                        Sabtu: 09:00 - 12:00 WIB<br />
                                        Minggu: Tutup
                                    </p>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div className="p-8 rounded-2xl border bg-card">
                                <h2 className="text-2xl font-semibold mb-6">Kirim Pesan</h2>
                                <form className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">Nama</label>
                                            <Input placeholder="Nama lengkap" />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">Email</label>
                                            <Input type="email" placeholder="email@example.com" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">Subjek</label>
                                        <Input placeholder="Tentang apa?" />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">Pesan</label>
                                        <textarea
                                            className="w-full min-h-[120px] px-3 py-2 rounded-md border bg-background resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="Tulis pesan Anda..."
                                        />
                                    </div>
                                    <Button type="submit" className="w-full">
                                        <Send className="w-4 h-4 mr-2" />
                                        Kirim Pesan
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
