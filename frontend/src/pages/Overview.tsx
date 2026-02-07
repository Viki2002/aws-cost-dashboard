import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { HeroMetrics, RecentAnomalies } from '@/components/dashboard'
import { CostTrendChart, ServiceDistributionChart, RegionalCostChart } from '@/components/charts'

export function Overview() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    }

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6"
        >
            <HeroMetrics />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <motion.div variants={item} className="col-span-4">
                    <Card className="glass-card h-full">
                        <CardHeader>
                            <CardTitle>Daily Cost Trend</CardTitle>
                            <CardDescription>
                                Spending over the last 30 days
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <CostTrendChart />
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div variants={item} className="col-span-3">
                    <Card className="glass-card h-full">
                        <CardHeader>
                            <CardTitle>Service Distribution</CardTitle>
                            <CardDescription>
                                Cost breakdown by AWS service
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ServiceDistributionChart />
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <motion.div variants={item} className="col-span-3">
                    <Card className="glass-card h-full">
                        <CardHeader>
                            <CardTitle>Regional Costs</CardTitle>
                            <CardDescription>
                                Top spending regions
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <RegionalCostChart />
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div variants={item} className="col-span-4">
                    <RecentAnomalies />
                </motion.div>
            </div>
        </motion.div>
    )
}
