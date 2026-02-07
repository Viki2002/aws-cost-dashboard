import {
    Area,
    AreaChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend
} from 'recharts'
import { formatCurrency } from '@/lib/utils'
import { useCostData } from '@/hooks'
import { SkeletonChart } from '@/components/ui'

export function CostTrendChart() {
    const { data, isLoading } = useCostData()

    if (isLoading || !data) {
        return <SkeletonChart />
    }

    // Format data for chart
    const chartData = data.dailyCosts.map((point) => ({
        date: new Date(point.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        cost: point.cost,
    }))

    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FF9900" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#FF9900" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis
                        dataKey="date"
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        minTickGap={30}
                    />
                    <YAxis
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `$${value}`}
                        width={60}
                    />
                    <Tooltip
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                return (
                                    <div className="glass-card p-3 border-none shadow-xl">
                                        <p className="text-sm font-medium text-muted-foreground mb-1">
                                            {payload[0].payload.date}
                                        </p>
                                        <p className="text-lg font-bold text-primary">
                                            {formatCurrency(payload[0].value as number)}
                                        </p>
                                    </div>
                                )
                            }
                            return null
                        }}
                    />
                    <Area
                        type="monotone"
                        dataKey="cost"
                        stroke="#FF9900"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorCost)"
                        animationDuration={1500}
                        activeDot={{ r: 6, strokeWidth: 0, fill: '#FF9900' }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}
