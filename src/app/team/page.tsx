"use client"

import { TopNav } from "@/components/layout/TopNav"
import { TeamContent } from "@/components/landing/team-content"
import { Footer } from "@/components/landing/footer"

export default function TeamPage() {
    return (
        <div className="min-h-screen">
            <TopNav />
            <TeamContent />
            <Footer />
        </div>
    )
}
