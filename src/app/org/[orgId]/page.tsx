"use client"

import { useState, use } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/shared/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Badge } from "@/components/shared/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { TopNav } from "@/components/layout/TopNav"
import { useOrganization, useOrganizationMembers, useOrganizationEvents } from "@/data/queries"
import type { OrganizationMember, Event } from "@/data/provider/types"
import {
    Users,
    Calendar,
    Mail,
    MapPin,
    Phone,
    ExternalLink,
    ChevronRight,
    Clock,
    Shield,
    CheckCircle,
} from "lucide-react"
import { format } from "date-fns"
import { id } from "date-fns/locale"

export default function OrgDetailPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: org, isLoading } = useOrganization(orgId)
    const { data: members = [] } = useOrganizationMembers(orgId)
    const { data: events = [] } = useOrganizationEvents(orgId)

    if (isLoading) {
        return (
            <div className="min-h-screen">
                <TopNav />
                <div className="animate-pulse container px-4 py-12">
                    <div className="h-48 bg-muted rounded-3xl mb-8" />
                    <div className="h-8 bg-muted rounded w-1/3 mb-4" />
                    <div className="h-4 bg-muted rounded w-2/3" />
                </div>
            </div>
        )
    }

    if (!org) {
        return (
            <div className="min-h-screen">
                <TopNav />
                <div className="container px-4 py-20 text-center">
                    <h1 className="text-2xl font-bold mb-4">Organisasi Tidak Ditemukan</h1>
                    <p className="text-muted-foreground mb-6">
                        Organisasi dengan ID "{orgId}" tidak ditemukan.
                    </p>
                    <Button asChild>
                        <Link href="/explore">Kembali ke Eksplor</Link>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-muted/20">
            <TopNav />

            {/* Hero Banner */}
            <div className="relative h-48 md:h-64 bg-gradient-to-br from-primary/30 via-purple-500/20 to-pink-500/20">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            </div>

            <div className="container px-4 md:px-6 -mt-16 relative z-10 pb-12">
                {/* Org Header */}
                <div className="bg-background rounded-3xl shadow-xl p-6 md:p-8 mb-8">
                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                        {/* Logo */}
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg flex-shrink-0">
                            {org.name.charAt(0)}
                        </div>

                        {/* Info */}
                        <div className="flex-1 space-y-4">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-2xl md:text-3xl font-bold">{org.name}</h1>
                                {org.is_open_member && (
                                    <Badge className="bg-green-500 hover:bg-green-500">
                                        <Users className="w-3 h-3 mr-1" />
                                        Buka Pendaftaran
                                    </Badge>
                                )}
                                {org.is_private ? (
                                    <Badge variant="secondary">Privat</Badge>
                                ) : (
                                    <Badge variant="outline">Publik</Badge>
                                )}
                            </div>

                            <p className="text-muted-foreground">
                                {org.description || "Organisasi mahasiswa"}
                            </p>

                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <Users className="w-4 h-4" />
                                    {org.member_count || 0} anggota
                                </span>
                                {org.location && (
                                    <span className="flex items-center gap-1">
                                        <MapPin className="w-4 h-4" />
                                        {org.location}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="flex gap-3 flex-shrink-0">
                            {org.is_open_member ? (
                                <Button size="lg" asChild>
                                    <Link href={`/auth/login?next=/org/${orgId}`}>
                                        Daftar Sekarang
                                        <ChevronRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <Button size="lg" variant="secondary" disabled>
                                    Pendaftaran Ditutup
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Tabs Content */}
                <Tabs defaultValue="about" className="space-y-6">
                    <TabsList className="w-full justify-start h-auto flex-wrap gap-1 bg-background p-1 rounded-2xl">
                        <TabsTrigger value="about" className="rounded-xl px-6">Tentang</TabsTrigger>
                        <TabsTrigger value="members" className="rounded-xl px-6">Pengurus</TabsTrigger>
                        <TabsTrigger value="events" className="rounded-xl px-6">Acara</TabsTrigger>
                        <TabsTrigger value="news" className="rounded-xl px-6">Berita</TabsTrigger>
                        <TabsTrigger value="contact" className="rounded-xl px-6">Kontak</TabsTrigger>
                    </TabsList>

                    {/* About Tab */}
                    <TabsContent value="about" className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Visi</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {org.vision || "Visi organisasi belum ditentukan."}
                                    </p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Misi</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {org.mission || "Misi organisasi belum ditentukan."}
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        {org.description && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Deskripsi</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                                        {org.description}
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </TabsContent>

                    {/* Members Tab */}
                    <TabsContent value="members" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Pengurus Inti</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {members.length === 0 ? (
                                    <p className="text-muted-foreground text-center py-8">
                                        Belum ada pengurus yang ditampilkan.
                                    </p>
                                ) : (
                                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                                        {members.map((member: OrganizationMember) => (
                                            <div
                                                key={member.id}
                                                className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors"
                                            >
                                                <Avatar className="h-14 w-14">
                                                    <AvatarImage src={member.user?.avatar_url} />
                                                    <AvatarFallback className="text-lg">
                                                        {member.user?.full_name?.charAt(0) || "?"}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-medium truncate">{member.user?.full_name}</p>
                                                    <p className="text-sm text-muted-foreground truncate">{member.position}</p>
                                                </div>
                                                {member.roles.includes("admin") && (
                                                    <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Events Tab */}
                    <TabsContent value="events" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Acara Mendatang</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {events.length === 0 ? (
                                    <p className="text-muted-foreground text-center py-8">
                                        Belum ada acara yang dijadwalkan.
                                    </p>
                                ) : (
                                    <div className="space-y-4">
                                        {events.map((event: Event) => (
                                            <div
                                                key={event.id}
                                                className="flex gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors"
                                            >
                                                <div className="w-16 text-center flex-shrink-0">
                                                    <div className="text-2xl font-bold text-primary">
                                                        {format(new Date(event.start_at), "dd")}
                                                    </div>
                                                    <div className="text-sm text-muted-foreground">
                                                        {format(new Date(event.start_at), "MMM", { locale: id })}
                                                    </div>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-medium">{event.title}</p>
                                                    <p className="text-sm text-muted-foreground truncate">
                                                        {event.description}
                                                    </p>
                                                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                                        <span className="flex items-center gap-1">
                                                            <Clock className="w-3 h-3" />
                                                            {format(new Date(event.start_at), "HH:mm")}
                                                        </span>
                                                        {event.location && (
                                                            <span className="flex items-center gap-1">
                                                                <MapPin className="w-3 h-3" />
                                                                {event.location}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* News Tab */}
                    <TabsContent value="news" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Berita Terbaru</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-center py-8">
                                    Belum ada berita yang dipublikasikan.
                                </p>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Contact Tab */}
                    <TabsContent value="contact" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Informasi Kontak</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {org.contact_email && (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <Mail className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Email</p>
                                            <a href={`mailto:${org.contact_email}`} className="text-primary hover:underline">
                                                {org.contact_email}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {org.contact_phone && (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <Phone className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Telepon</p>
                                            <a href={`tel:${org.contact_phone}`} className="text-primary hover:underline">
                                                {org.contact_phone}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {org.location && (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <MapPin className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Lokasi</p>
                                            <p>{org.location}</p>
                                        </div>
                                    </div>
                                )}

                                {!org.contact_email && !org.contact_phone && !org.location && (
                                    <p className="text-muted-foreground text-center py-4">
                                        Informasi kontak belum tersedia.
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
