import React from 'react'
import { cn } from '@/lib/utils'
import { motion, HTMLMotionProps } from 'framer-motion'

interface SkeletonProps extends HTMLMotionProps<"div"> {
    variant?: 'default' | 'circular' | 'text'
    animate?: boolean
}

function Skeleton({
    className,
    variant = 'default',
    animate = true,
    ...props
}: SkeletonProps) {
    const variants = {
        default: 'rounded-md',
        circular: 'rounded-full',
        text: 'rounded h-4 w-full',
    }

    return (
        <motion.div
            className={cn(
                'skeleton bg-secondary/50',
                variants[variant],
                className
            )}
            initial={animate ? { opacity: 0.5 } : undefined}
            animate={animate ? { opacity: [0.5, 1, 0.5] } : undefined}
            transition={animate ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : undefined}
            {...props}
        />
    )
}

function SkeletonCard({ className }: { className?: string }) {
    return (
        <div className={cn('glass-card p-6 space-y-4', className)}>
            <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-8 rounded-full" />
            </div>
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-3 w-20" />
        </div>
    )
}

function SkeletonChart({ className }: { className?: string }) {
    return (
        <div className={cn('glass-card p-6', className)}>
            <Skeleton className="h-5 w-32 mb-4" />
            <div className="flex items-end gap-2 h-48">
                {Array.from({ length: 12 }).map((_, i) => (
                    <Skeleton
                        key={i}
                        className="flex-1"
                        style={{ height: `${30 + Math.random() * 70}%` }}
                    />
                ))}
            </div>
        </div>
    )
}

function SkeletonTable({ rows = 5 }: { rows?: number }) {
    return (
        <div className="glass-card p-6 space-y-4">
            <div className="flex gap-4 pb-4 border-b border-border">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-28" />
            </div>
            {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className="flex gap-4 py-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-28" />
                </div>
            ))}
        </div>
    )
}

export { Skeleton, SkeletonCard, SkeletonChart, SkeletonTable }
