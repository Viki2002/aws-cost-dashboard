import { cn } from '@/lib/utils'

export function Kbd({ children, className }: React.HTMLAttributes<HTMLElement>) {
    return (
        <kbd
            className={cn(
                "pointer-events-none inline-flex h-6 select-none items-center rounded border border-white/10 bg-secondary/50 px-2 font-mono text-[10px] font-medium text-muted-foreground opacity-100 shadow-sm",
                className
            )}
        >
            {children}
        </kbd>
    )
}
