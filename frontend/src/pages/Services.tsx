import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatPercentage } from '@/lib/utils'
import { useCostData } from '@/hooks'
import { ArrowUpDown, Filter, ArrowRight } from 'lucide-react'

export function Services() {
    const { data, isLoading } = useCostData()

    if (isLoading || !data) {
        return <div>Loading...</div>
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Service Breakdown</h2>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                        <Filter className="mr-2 h-4 w-4" />
                        Filter
                    </Button>
                    <Button variant="outline" size="sm">
                        <ArrowUpDown className="mr-2 h-4 w-4" />
                        Sort
                    </Button>
                </div>
            </div>

            <div className="grid gap-4">
                {data.serviceBreakdown.map((service, i) => (
                    <motion.div
                        key={service.service}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <Card className="glass-card hover:bg-white/5 transition-colors group">
                            <div className="flex items-center justify-between p-6">
                                <div className="flex items-center gap-4">
                                    <div
                                        className="h-10 w-10 rounded-lg flex items-center justify-center font-bold text-white shadow-lg"
                                        style={{ backgroundColor: service.color }}
                                    >
                                        {service.service.substring(0, 2).toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">{service.service}</h3>
                                        <p className="text-sm text-muted-foreground">
                                            {formatPercentage(service.percentage)} of total spend
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-muted-foreground">MoM Change</p>
                                        <div className={`flex items-center justify-end font-medium ${service.change > 0 ? 'text-red-400' : 'text-green-400'}`}>
                                            {service.change > 0 ? '+' : ''}{service.change}%
                                        </div>
                                    </div>

                                    <div className="text-right w-32">
                                        <p className="text-sm font-medium text-muted-foreground">Cost</p>
                                        <p className="text-xl font-bold font-mono">
                                            {formatCurrency(service.cost)}
                                        </p>
                                    </div>

                                    <Button variant="ghost" size="icon" className="group-hover:translate-x-1 transition-transform">
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                            <div className="h-1 w-full bg-secondary/30 mt-[-4px] relative overflow-hidden rounded-b-xl">
                                <motion.div
                                    className="h-full absolute left-0 top-0"
                                    style={{ backgroundColor: service.color }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${service.percentage}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                />
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    )
}
