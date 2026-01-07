import { Navbar } from "@/components/landing/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { AboutSection } from "@/components/landing/about-section"
import { CalendarPreview } from "@/components/dashboard/calendar-preview"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { PartnersSection } from "@/components/landing/partners-section"
import { FAQSection } from "@/components/landing/faq-section"
import { Footer } from "@/components/landing/footer"
import { Backend } from "@/backend"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const user = await Backend.auth.getUser()
  const notifications = await Backend.notifications.list()

  return (
    <div className="min-h-screen">
      <Navbar user={user} notifications={notifications} />
      <main>
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <CalendarPreview />
        <TestimonialsSection />
        <PartnersSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  )
}
