import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend
} from 'recharts'
import { formatCurrency, formatPercentage, getChartColor } from '@/lib/utils'
import { useCostData } from '@/hooks'
import { SkeletonChart } from '@/components/ui'

export function ServiceDistributionChart() {
    const { data, isLoading } = useCostData()

    if (isLoading || !data) {
        return <SkeletonChart className="h-[300px]" />
    }

    const chartData = data.serviceBreakdown.map((item, index) => ({
        name: item.service,
        value: item.cost,
        percentage: item.percentage,
        color: item.color || getChartColor(index),
    }))

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                        stroke="none"
                        animationBegin={200}
                        animationDuration={1000}
                    >
                        {chartData.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={entry.color}
                                className="hover:opacity-80 transition-opacity cursor-pointer"
                            />
                        ))}
                    </Pie>
                    <Tooltip
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                const data = payload[0].payload
                                return (
                                    <div className="glass-card p-3 border-none shadow-xl min-w-[150px]">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: data.color }}
                                            />
                                            <span className="font-medium">{data.name}</span>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xl font-bold">
                                                {formatCurrency(data.value)}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {formatPercentage(data.percentage)} of total
                                            </p>
                                        </div>
                                    </div>
                                )
                            }
                            return null
                        }}
                    />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        formatter={(value) => <span className="text-xs text-muted-foreground ml-1">{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}
