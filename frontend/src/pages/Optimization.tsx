import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCostData } from '@/hooks'
import { formatCurrency } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'

export function Optimization() {
    const { data, isLoading } = useCostData()

    if (isLoading || !data) {
        return <div>Loading...</div>
    }

    const recommendations = data.recommendations || []
    const totalPotentialSavings = recommendations.reduce((acc, curr) => acc + curr.potentialSavings, 0)

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <Card className="bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border-emerald-500/20">
                <CardContent className="p-6 flex items-center justify-between">
                    <div className="space-y-1">
                        <h2 className="text-2xl font-bold tracking-tight text-emerald-400">Optimization Opportunities</h2>
                        <p className="text-emerald-400/80">
                            We found {recommendations.length} ways to reduce your monthly AWS bill.
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-medium text-emerald-400/80">Potential Monthly Savings</p>
                        <p className="text-3xl font-bold text-emerald-400">{formatCurrency(totalPotentialSavings)}</p>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {recommendations.map((rec, i) => (
                    <motion.div
                        key={rec.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="glass-card hover:border-primary/50 transition-all h-full flex flex-col">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <Badge variant={
                                        rec.priority === 'high' ? 'destructive' :
                                            rec.priority === 'medium' ? 'warning' : 'default'
                                    }>
                                        {rec.priority.toUpperCase()}
                                    </Badge>
                                    <Badge variant="outline" className="capitalize">
                                        {rec.category}
                                    </Badge>
                                </div>
                                <CardTitle className="mt-4">{rec.title}</CardTitle>
                                <CardDescription className="line-clamp-2">
                                    {rec.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Impact</span>
                                        <span className="font-medium">{rec.affectedResources} resources affected</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-muted-foreground">Complexity</span>
                                            <div className="flex gap-1">
                                                {[1, 2, 3].map((level) => {
                                                    const complexity = rec.priority === 'high' ? 1 : rec.priority === 'medium' ? 2 : 3;
                                                    return (
                                                        <div
                                                            key={level}
                                                            className={`h-1.5 w-4 rounded-full ${level <= complexity ? 'bg-primary' : 'bg-secondary'}`}
                                                        />
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="flex items-center justify-between border-t border-white/5 pt-6">
                                <div>
                                    <p className="text-xs text-muted-foreground">Estimated Savings</p>
                                    <p className="text-xl font-bold text-green-400">
                                        {formatCurrency(rec.potentialSavings)}<span className="text-xs text-muted-foreground font-normal">/mo</span>
                                    </p>
                                </div>
                                <Button size="sm" className="gap-2">
                                    Apply <ArrowRight className="h-3 w-3" />
                                </Button>
                            </CardFooter>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    )
}
