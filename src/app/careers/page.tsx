import Link from "next/link"
import { TopNav } from "@/components/layout/TopNav"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/shared/ui/button"
import { Briefcase, MapPin, Clock, ArrowRight, Users, Zap, Heart } from "lucide-react"

const jobs = [
    {
        title: "Frontend Developer",
        type: "Full-time",
        location: "Remote / Hybrid",
        department: "Engineering"
    },
    {
        title: "UI/UX Designer",
        type: "Full-time",
        location: "Jakarta",
        department: "Design"
    },
    {
        title: "Backend Developer",
        type: "Full-time",
        location: "Remote",
        department: "Engineering"
    },
    {
        title: "Community Manager",
        type: "Part-time",
        location: "Remote",
        department: "Operations"
    }
]

const benefits = [
    { icon: Users, title: "Tim yang Supportive", description: "Bekerja dengan tim yang kolaboratif dan saling mendukung." },
    { icon: Zap, title: "Teknologi Modern", description: "Gunakan tools dan teknologi terbaru dalam pengembangan." },
    { icon: Heart, title: "Work-Life Balance", description: "Jam kerja fleksibel dan kebijakan remote-friendly." },
]

export default function CareersPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <TopNav />
            <main className="flex-1 pt-20">
                <div className="container px-4 py-16">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                                <Briefcase className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-4xl font-bold mb-4">Karir di SIMAORKA</h1>
                            <p className="text-lg text-muted-foreground">
                                Bergabunglah dengan tim kami dan bantu membangun masa depan organisasi kampus.
                            </p>
                        </div>

                        {/* Benefits */}
                        <div className="grid md:grid-cols-3 gap-6 mb-16">
                            {benefits.map((benefit, i) => (
                                <div key={i} className="p-6 rounded-xl border bg-card text-center">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                        <benefit.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                                </div>
                            ))}
                        </div>

                        {/* Open Positions */}
                        <div>
                            <h2 className="text-2xl font-bold mb-6">Posisi Terbuka</h2>
                            <div className="space-y-4">
                                {jobs.map((job, i) => (
                                    <Link
                                        key={i}
                                        href="#"
                                        className="block p-6 rounded-xl border bg-card hover:shadow-lg transition-all group"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                                                    {job.department}
                                                </span>
                                                <h3 className="text-xl font-semibold mt-2 group-hover:text-primary transition-colors">
                                                    {job.title}
                                                </h3>
                                                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        {job.type}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MapPin className="w-4 h-4" />
                                                        {job.location}
                                                    </span>
                                                </div>
                                            </div>
                                            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 border text-center">
                            <h3 className="text-xl font-semibold mb-2">Tidak menemukan posisi yang cocok?</h3>
                            <p className="text-muted-foreground mb-4">
                                Kirim CV Anda dan kami akan menghubungi jika ada posisi yang sesuai.
                            </p>
                            <Button asChild>
                                <Link href="mailto:careers@simaorka.id">
                                    Kirim CV
                                    <ArrowRight className="ml-2 w-4 h-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
