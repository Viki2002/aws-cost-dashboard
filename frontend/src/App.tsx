import { useEffect } from 'react'
import { Layout } from '@/components/layout'
import { useAppStore } from '@/store/appStore'
import { Overview, Services, Optimization } from '@/pages'
import { AnimatePresence, motion } from 'framer-motion'
import { Skeleton } from '@/components/ui/skeleton'

export default function App() {
    const { activeTab, theme, setTheme } = useAppStore()

    // Initialize theme
    useEffect(() => {
        const root = window.document.documentElement
        root.classList.remove('light', 'dark')
        root.classList.add(theme)
    }, [theme])

    // Simple router based on active tab
    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return <Overview />
            case 'services':
                return <Services />
            case 'optimization':
                return <Optimization />
            case 'trends':
                return (
                    <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                        <div className="p-6 rounded-full bg-secondary/30 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Trends Analysis</h2>
                        <p>Advanced trend analysis coming soon...</p>
                    </div>
                )
            case 'anomalies':
                return (
                    <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                        <div className="p-6 rounded-full bg-secondary/30 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-alert-octagon"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Detailed Anomalies</h2>
                        <p>Advanced anomaly detection coming soon...</p>
                    </div>
                )
            case 'budgets':
                return (
                    <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                        <div className="p-6 rounded-full bg-secondary/30 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pie-chart"><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Budget Management</h2>
                        <p>Budget creation and alerts coming soon...</p>
                    </div>
                )
            default:
                return <Overview />
        }
    }

    return (
        <Layout>
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                >
                    {renderContent()}
                </motion.div>
            </AnimatePresence>
        </Layout>
    )
}
