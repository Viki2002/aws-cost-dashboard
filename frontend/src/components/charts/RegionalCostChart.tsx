import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts'
import { formatCurrency, getChartColor } from '@/lib/utils'
import { useCostData } from '@/hooks'
import { SkeletonChart } from '@/components/ui'

export function RegionalCostChart() {
    const { data, isLoading } = useCostData()

    if (isLoading || !data) {
        return <SkeletonChart className="h-[300px]" />
    }

    const chartData = data.regionalBreakdown

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={chartData}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                    barSize={20}
                >
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis type="number" hide />
                    <YAxis
                        dataKey="region"
                        type="category"
                        width={100}
                        tick={{ fill: '#888888', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                const data = payload[0].payload
                                return (
                                    <div className="glass-card p-3 border-none shadow-xl">
                                        <p className="font-medium mb-1">{data.region}</p>
                                        <p className="text-lg font-bold text-primary">
                                            {formatCurrency(data.cost)}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {data.percentage}% of global spend
                                        </p>
                                    </div>
                                )
                            }
                            return null
                        }}
                    />
                    <Bar
                        dataKey="cost"
                        radius={[0, 4, 4, 0]}
                        animationDuration={1500}
                    >
                        {chartData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={getChartColor(index + 2)} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
