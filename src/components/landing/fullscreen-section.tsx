"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"

interface FullscreenSectionProps {
    id: string
    className?: string
    children: ReactNode
    background?: "default" | "muted" | "gradient" | "dark"
}

const backgroundStyles = {
    default: "bg-background",
    muted: "bg-muted/30",
    gradient: "bg-gradient-to-br from-primary/5 via-background to-background",
    dark: "bg-gradient-to-br from-primary to-purple-600 text-white",
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
        },
    },
}

export function FullscreenSection({
    id,
    className = "",
    children,
    background = "default"
}: FullscreenSectionProps) {
    return (
        <section
            id={id}
            className={`min-h-screen snap-start snap-always flex items-center justify-center relative overflow-hidden ${backgroundStyles[background]} ${className}`}
        >
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={containerVariants}
                className="w-full"
            >
                {children}
            </motion.div>
        </section>
    )
}

// Export animation variants for use in child components
export { containerVariants, itemVariants }

// Animated wrapper for individual items
export function AnimatedItem({
    children,
    className = "",
    delay = 0
}: {
    children: ReactNode
    className?: string
    delay?: number
}) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 0.6,
                        delay,
                        ease: [0.22, 1, 0.36, 1],
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// Counter animation for stats
export function AnimatedCounter({
    value,
    suffix = "",
    className = ""
}: {
    value: number
    suffix?: string
    className?: string
}) {
    return (
        <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={className}
        >
            <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                {value}{suffix}
            </motion.span>
        </motion.span>
    )
}
