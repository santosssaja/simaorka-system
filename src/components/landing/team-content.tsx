"use client"

import { Card } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Github, Linkedin, Mail, Heart, Code2, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

const team = [
    {
        name: "Ahmad Revaldo",
        role: "Database Engineer",
        image: "/team/ahmad-revaldo.jpg",
        bio: "Ahmad Revaldo adalah seorang Database Engineer yang memiliki pengalaman dalam mengembangkan database yang skalabel dan efisien. Beliau memiliki pengetahuan yang luas tentang desain database, manajemen data, dan optimasi performa. Ahmad Revaldo terus belajar dan mengadopsi teknologi terbaru untuk memastikan solusi yang terbaik untuk sistem kampus.",
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "revaldo@simaorka.id",
    },
    {
        name: "Fajrul Falakhil Mujaddid",
        role: "Project Manager",
        image: "/team/fajrul-falakhil-mujaddid.jpg",
        bio: "Fajrul Falakhil Mujaddid adalah seorang Project Manager yang memiliki pengalaman dalam mengelola proyek dengan efektif dan efisien. Beliau memiliki pengetahuan yang luas tentang manajemen proyek, timeline, dan kualitas. Fajrul terus belajar dan mengadopsi teknologi terbaru untuk memastikan solusi yang terbaik untuk sistem kampus.",
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "fajrul@simaorka.id",
    },
    {
        name: "Ilham Irwani Musthofa",
        role: "UI/UX Designer",
        image: "/team/ilham-irwani-musthofa.jpg",
        bio: "Ilham Irwani Musthofa adalah seorang UI/UX Designer yang memiliki pengalaman dalam mengembangkan antarmuka pengguna yang intuitif dan responsif. Beliau memiliki pengetahuan yang luas tentang desain antarmuka pengguna, interaksi, dan pengalaman pengguna. Ilham terus belajar dan mengadopsi teknologi terbaru untuk memastikan solusi yang terbaik untuk sistem kampus.",
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "ilham@simaorka.id",
    },
    {
        name: "Leni Kilalar",
        role: "Backend Developer",
        image: "/team/leni-kilalar.jpg",
        bio: "Leni Kilalar adalah seorang Backend Developer yang memiliki pengalaman dalam mengembangkan API yang efisien dan skalabel. Beliau memiliki pengetahuan yang luas tentang desain API, manajemen data, dan optimasi performa. Leni terus belajar dan mengadopsi teknologi terbaru untuk memastikan solusi yang terbaik untuk sistem kampus.",
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "leni@simaorka.id",
    },
    {
        name: "Santoso",
        role: "Frontend Developer",
        image: "/team/santoso.jpg",
        bio: "Santoso adalah seorang Frontend Developer yang memiliki pengalaman dalam mengembangkan antarmuka pengguna yang intuitif dan responsif. Beliau memiliki pengetahuan yang luas tentang desain antarmuka pengguna, interaksi, dan pengalaman pengguna. Santoso terus belajar dan mengadopsi teknologi terbaru untuk memastikan solusi yang terbaik untuk sistem kampus.",
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        email: "santoso@simaorka.id",
    },
]

const values = [
    {
        icon: Heart,
        title: "Passion untuk Pendidikan",
        description: "Kami percaya teknologi dapat mengubah cara organisasi kampus beroperasi",
    },
    {
        icon: Code2,
        title: "Kualitas Kode",
        description: "Komitmen pada clean code, best practices, dan maintainability",
    },
    {
        icon: Sparkles,
        title: "Inovasi Berkelanjutan",
        description: "Terus belajar dan mengadopsi teknologi terbaru untuk solusi terbaik",
    },
]

export function TeamContent() {
    return (
        <main className="pt-24 pb-16">
            {/* Hero Section */}
            <section className="py-12 lg:py-20">
                <div className="container mx-auto px-4 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto mb-16"
                    >
                        <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-balance">Tim di Balik SIMAORKA</h1>
                        <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                            Kami adalah tim developer passionate yang berdedikasi untuk membuat platform manajemen organisasi kampus
                            yang mudah dan efisien untuk semua mahasiswa Indonesia
                        </p>
                    </motion.div>

                    {/* Team Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                        {team.map((member, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <Card className="p-6 h-full hover:shadow-lg transition-all hover:-translate-y-1">
                                    <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
                                        <img
                                            src={member.image || "/placeholder.svg"}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="text-center mb-4">
                                        <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                        <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
                                        <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                                    </div>
                                    <div className="flex justify-center gap-2">
                                        <Button variant="ghost" size="icon" asChild>
                                            <a href={member.github} target="_blank" rel="noopener noreferrer">
                                                <Github className="h-4 w-4" />
                                            </a>
                                        </Button>
                                        <Button variant="ghost" size="icon" asChild>
                                            <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                                                <Linkedin className="h-4 w-4" />
                                            </a>
                                        </Button>
                                        <Button variant="ghost" size="icon" asChild>
                                            <a href={`mailto:${member.email}`}>
                                                <Mail className="h-4 w-4" />
                                            </a>
                                        </Button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Values Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">Nilai-Nilai Kami</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {values.map((value, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                >
                                    <Card className="p-8 text-center h-full">
                                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <value.icon className="w-8 h-8 text-primary" />
                                        </div>
                                        <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* CTA Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Ingin Bergabung dengan Kami?</h2>
                        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Kami selalu mencari talent berbakat untuk bergabung dalam misi kami membuat teknologi kampus yang lebih
                            baik
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" asChild>
                                <a href="mailto:careers@simaorka.id">
                                    <Mail className="mr-2 h-5 w-5" />
                                    Kirim CV Anda
                                </a>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/">Kembali ke Beranda</Link>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    )
}
