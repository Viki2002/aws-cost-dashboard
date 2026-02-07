import { motion } from 'framer-motion'
import { AlertOctagon, ArrowRight, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import { useCostData } from '@/hooks'
import { Skeleton } from '@/components/ui/skeleton'

export function RecentAnomalies() {
    const { data, isLoading } = useCostData()

    if (isLoading || !data) {
        return (
            <Card className="glass-card h-full">
                <CardHeader>
                    <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <Skeleton key={i} className="h-16 w-full rounded-lg" />
                        ))}
                    </div>
                </CardContent>
            </Card>
        )
    }

    const anomalies = data.anomalies.slice(0, 3)

    return (
        <Card className="glass-card h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium">Recent Anomalies</CardTitle>
                <Button variant="ghost" size="sm" className="text-xs h-8">
                    View All <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {anomalies.length > 0 ? (
                        anomalies.map((anomaly, index) => (
                            <motion.div
                                key={anomaly.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                            >
                                <div className={`p-2 rounded-full mt-1 ${anomaly.severity === 'high' ? 'bg-red-500/10 text-red-500' :
                                        anomaly.severity === 'medium' ? 'bg-yellow-500/10 text-yellow-500' :
                                            'bg-blue-500/10 text-blue-500'
                                    }`}>
                                    <AlertOctagon className="h-4 w-4" />
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium">{anomaly.service}</p>
                                        <Badge variant={
                                            anomaly.severity === 'high' ? 'destructive' :
                                                anomaly.severity === 'medium' ? 'warning' : 'default'
                                        }>
                                            {anomaly.severity}
                                        </Badge>
                                    </div>
                                    <p className="text-xs text-muted-foreground mr-4">
                                        {anomaly.description}
                                    </p>
                                    <div className="flex items-center gap-2 pt-1">
                                        <span className="text-xs font-mono text-red-400">
                                            +{formatCurrency(anomaly.actualCost - anomaly.expectedCost)}
                                        </span>
                                        <span className="text-[10px] text-muted-foreground">
                                            ({anomaly.date})
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
                            <CheckCircle2 className="h-12 w-12 mb-3 text-green-500/50" />
                            <p>No recent anomalies detected.</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
