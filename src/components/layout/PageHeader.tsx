import { cn } from "@/lib/utils"
import { Breadcrumbs } from "./Breadcrumbs"

interface PageHeaderProps {
    title: string
    description?: string
    actions?: React.ReactNode
    breadcrumbs?: { label: string; href?: string }[]
    className?: string
}

export function PageHeader({
    title,
    description,
    actions,
    breadcrumbs,
    className,
}: PageHeaderProps) {
    return (
        <div className={cn("space-y-4 pb-6", className)}>
            {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                    <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h1>
                    {description && (
                        <p className="text-sm md:text-base text-muted-foreground">{description}</p>
                    )}
                </div>
                {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
            </div>
        </div>
    )
}
