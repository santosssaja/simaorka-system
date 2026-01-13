import { LucideIcon } from "lucide-react"
import { Button } from "@/components/shared/ui/button"
import Link from "next/link"

interface EmptyStateProps {
    icon: LucideIcon
    title: string
    description: string
    action?: {
        label: string
        href?: string
        onClick?: () => void
    }
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center border rounded-lg border-dashed bg-muted/10 mx-auto w-full">
            <div className="rounded-full bg-primary/10 p-4 mb-4">
                <Icon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-sm mb-6">{description}</p>
            {action && (
                action.href ? (
                    <Button asChild>
                        <Link href={action.href}>{action.label}</Link>
                    </Button>
                ) : (
                    <Button onClick={action.onClick}>{action.label}</Button>
                )
            )}
        </div>
    )
}
