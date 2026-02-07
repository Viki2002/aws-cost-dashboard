import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight, TrendingUp, DollarSign, Wallet, Activity } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { SkeletonCard } from '@/components/ui/skeleton'
import { formatCurrency, formatPercentage } from '@/lib/utils'
import { useCostData } from '@/hooks'

export function HeroMetrics() {
    const { data, isLoading } = useCostData()

    if (isLoading || !data) {
        return (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
        )
    }

    const metrics = [
        {
            title: 'Current Month Spend',
            value: formatCurrency(data.summary.currentMonthSpend),
            change: data.summary.monthOverMonthChange,
            icon: DollarSign,
            color: 'text-primary',
            bg: 'bg-primary/10',
        },
        {
            title: 'Forecasted Month End',
            value: formatCurrency(data.summary.forecastedMonthEnd),
            subtext: 'Based on current trend',
            icon: TrendingUp,
            color: 'text-blue-400',
            bg: 'bg-blue-400/10',
        },
        {
            title: 'Budget Utilization',
            value: formatPercentage(data.summary.budgetUtilization),
            subtext: `${formatCurrency(data.summary.remainingBudget)} remaining`,
            icon: Wallet,
            color: data.summary.budgetUtilization > 90 ? 'text-red-400' : 'text-green-400',
            bg: data.summary.budgetUtilization > 90 ? 'bg-red-400/10' : 'bg-green-400/10',
        },
        {
            title: 'Daily Average',
            value: formatCurrency(data.summary.dailyAverage),
            change: 2.4, // Example diff
            icon: Activity,
            color: 'text-purple-400',
            bg: 'bg-purple-400/10',
        },
    ]

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, index) => (
                <motion.div
                    key={metric.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                >
                    <Card className="glass-card hover:border-primary/50 transition-colors">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between space-y-0 pb-2">
                                <p className="text-sm font-medium text-muted-foreground">
                                    {metric.title}
                                </p>
                                <div className={`p-2 rounded-full ${metric.bg}`}>
                                    <metric.icon className={`h-4 w-4 ${metric.color}`} />
                                </div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <div className="text-2xl font-bold tracking-tight">
                                    {metric.value}
                                </div>
                                {metric.change !== undefined && (
                                    <div className="flex items-center text-xs">
                                        {metric.change > 0 ? (
                                            <ArrowUpRight className="mr-1 h-3 w-3 text-red-400" />
                                        ) : (
                                            <ArrowDownRight className="mr-1 h-3 w-3 text-green-400" />
                                        )}
                                        <span
                                            className={metric.change > 0 ? "text-red-400" : "text-green-400"}
                                        >
                                            {Math.abs(metric.change)}%
                                        </span>
                                        <span className="text-muted-foreground ml-1">from last month</span>
                                    </div>
                                )}
                                {metric.subtext && (
                                    <p className="text-xs text-muted-foreground">
                                        {metric.subtext}
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>
    )
}
