"use client"

import { useEffect, useRef, useState, ReactNode, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronUp, ChevronDown } from "lucide-react"

interface FullscreenWrapperProps {
    children: ReactNode
    sectionIds: string[]
    onSectionChange?: (index: number) => void
}

export function FullscreenWrapper({ children, sectionIds, onSectionChange }: FullscreenWrapperProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [currentSection, setCurrentSection] = useState(0)
    const [isScrolling, setIsScrolling] = useState(false)

    // Notify parent when currentSection changes
    useEffect(() => {
        if (onSectionChange) {
            onSectionChange(currentSection)
        }
    }, [currentSection, onSectionChange])

    const scrollToSection = useCallback((index: number) => {
        if (index < 0 || index >= sectionIds.length || isScrolling) return

        setIsScrolling(true)
        const section = document.getElementById(sectionIds[index])
        if (section) {
            section.scrollIntoView({ behavior: "smooth" })
            setCurrentSection(index)
        }

        // Prevent rapid scrolling
        setTimeout(() => setIsScrolling(false), 800)
    }, [sectionIds, isScrolling])

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowDown" || e.key === "PageDown") {
                e.preventDefault()
                scrollToSection(currentSection + 1)
            } else if (e.key === "ArrowUp" || e.key === "PageUp") {
                e.preventDefault()
                scrollToSection(currentSection - 1)
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [currentSection, scrollToSection])

    // Intersection Observer to track current section
    useEffect(() => {
        const observers: IntersectionObserver[] = []

        sectionIds.forEach((id, index) => {
            const section = document.getElementById(id)
            if (!section) return

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                            setCurrentSection(index)
                        }
                    })
                },
                { threshold: 0.5 }
            )

            observer.observe(section)
            observers.push(observer)
        })

        return () => observers.forEach((obs) => obs.disconnect())
    }, [sectionIds])

    return (
        <div
            ref={containerRef}
            className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth"
        >
            {children}

            {/* Navigation Dots */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3">
                {sectionIds.map((id, index) => (
                    <button
                        key={id}
                        onClick={() => scrollToSection(index)}
                        className={`group relative flex items-center justify-center transition-all duration-300`}
                        aria-label={`Go to section ${index + 1}`}
                    >
                        <span
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSection === index
                                    ? "bg-primary scale-125"
                                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                                }`}
                        />
                        <span className="absolute right-6 px-2 py-1 text-xs bg-background border rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {id.replace(/-/g, " ").replace(/^\w/, c => c.toUpperCase())}
                        </span>
                    </button>
                ))}
            </div>

            {/* Arrow Navigation Hint */}
            <AnimatePresence>
                {currentSection < sectionIds.length - 1 && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        onClick={() => scrollToSection(currentSection + 1)}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <span className="text-xs hidden md:block">Scroll atau tekan ↓</span>
                        <motion.div
                            animate={{ y: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                        >
                            <ChevronDown className="w-6 h-6" />
                        </motion.div>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Scroll to top button */}
            <AnimatePresence>
                {currentSection > 0 && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => scrollToSection(0)}
                        className="fixed bottom-8 right-8 z-50 p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-shadow"
                    >
                        <ChevronUp className="w-5 h-5" />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    )
}
