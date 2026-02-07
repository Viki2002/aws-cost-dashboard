import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function formatCurrency(value: number, compact = false): string {
    if (compact && Math.abs(value) >= 1000) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            notation: 'compact',
            maximumFractionDigits: 1,
        }).format(value)
    }

    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value)
}

export function formatPercentage(value: number, showSign = false): string {
    const formatted = new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    }).format(value / 100)

    if (showSign && value > 0) {
        return `+${formatted}`
    }
    return formatted
}

export function formatNumber(value: number, compact = false): string {
    return new Intl.NumberFormat('en-US', {
        notation: compact ? 'compact' : 'standard',
        maximumFractionDigits: compact ? 1 : 2,
    }).format(value)
}

export function getChangeColor(change: number): string {
    if (change > 5) return 'text-red-400'
    if (change > 0) return 'text-orange-400'
    if (change < -5) return 'text-green-400'
    if (change < 0) return 'text-emerald-400'
    return 'text-muted-foreground'
}

export function getChangeIcon(change: number): 'up' | 'down' | 'neutral' {
    if (change > 0) return 'up'
    if (change < 0) return 'down'
    return 'neutral'
}

export function getSeverityColor(severity: 'low' | 'medium' | 'high'): string {
    switch (severity) {
        case 'high':
            return 'text-red-400 bg-red-400/10 border-red-400/20'
        case 'medium':
            return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
        case 'low':
            return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
    }
}

export function getStatusColor(status: 'healthy' | 'warning' | 'critical'): string {
    switch (status) {
        case 'healthy':
            return 'text-green-400'
        case 'warning':
            return 'text-yellow-400'
        case 'critical':
            return 'text-red-400'
    }
}

export function getStatusBgColor(status: 'healthy' | 'warning' | 'critical'): string {
    switch (status) {
        case 'healthy':
            return 'bg-green-400'
        case 'warning':
            return 'bg-yellow-400'
        case 'critical':
            return 'bg-red-400'
    }
}

export const CHART_COLORS = [
    '#FF9900', // AWS Orange
    '#3B82F6', // Blue
    '#22C55E', // Green
    '#A855F7', // Purple
    '#EC4899', // Pink
    '#06B6D4', // Cyan
    '#F59E0B', // Amber
    '#EF4444', // Red
    '#6366F1', // Indigo
    '#14B8A6', // Teal
]

export function getChartColor(index: number): string {
    return CHART_COLORS[index % CHART_COLORS.length]
}

export function debounce<T extends (...args: unknown[]) => void>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout | null = null

    return function executedFunction(...args: Parameters<T>) {
        if (timeout) {
            clearTimeout(timeout)
        }
        timeout = setTimeout(() => {
            func(...args)
        }, wait)
    }
}

export function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
}
