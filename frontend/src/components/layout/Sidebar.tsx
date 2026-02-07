import { motion } from 'framer-motion'
import {
    LayoutDashboard,
    TrendingUp,
    Server,
    Zap,
    AlertOctagon,
    PieChart,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight
} from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { TAB_CONFIG, useKeyboardShortcuts } from '@/hooks'

export function Sidebar() {
    const { activeTab, setActiveTab, isSidebarCollapsed, toggleSidebar } = useAppStore()

    // Initialize shortcuts
    useKeyboardShortcuts()

    const navItems = [
        { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
        { id: 'trends', icon: TrendingUp, label: 'Cost Trends' },
        { id: 'services', icon: Server, label: 'Services' },
        { id: 'optimization', icon: Zap, label: 'Optimization' },
        { id: 'anomalies', icon: AlertOctagon, label: 'Anomalies' },
        { id: 'budgets', icon: PieChart, label: 'Budgets' },
    ]

    return (
        <motion.aside
            initial={false}
            animate={{
                width: isSidebarCollapsed ? 80 : 280,
            }}
            className="hidden md:flex h-[calc(100vh-4rem)] sticky top-16 flex-col border-r border-white/5 bg-background/50 backdrop-blur-xl z-30"
        >
            <div className="flex-1 px-4 py-6 space-y-2">
                {navItems.map((item) => {
                    const isActive = activeTab === item.id
                    return (
                        <Button
                            key={item.id}
                            variant="ghost"
                            className={cn(
                                "w-full justify-start relative overflow-hidden transition-all duration-300",
                                isActive
                                    ? "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
                                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
                                isSidebarCollapsed ? "px-2 justify-center" : "px-4"
                            )}
                            onClick={() => setActiveTab(item.id as any)}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeNav"
                                    className="absolute left-0 w-1 h-full bg-primary rounded-r-full"
                                />
                            )}
                            <item.icon className={cn("h-5 w-5", !isSidebarCollapsed && "mr-3", isActive && "text-primary drop-shadow-[0_0_8px_rgba(255,153,0,0.5)]")} />

                            {!isSidebarCollapsed && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="font-medium"
                                >
                                    {item.label}
                                </motion.span>
                            )}

                            {!isSidebarCollapsed && isActive && (
                                <motion.div
                                    layoutId="navGlow"
                                    className="absolute inset-0 bg-primary/5 rounded-lg -z-10"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                        </Button>
                    )
                })}
            </div>

            <div className="p-4 border-t border-white/5 space-y-2">
                <Button
                    variant="ghost"
                    className={cn(
                        "w-full justify-start text-muted-foreground hover:text-foreground",
                        isSidebarCollapsed ? "px-2 justify-center" : "px-4"
                    )}
                >
                    <Settings className={cn("h-5 w-5", !isSidebarCollapsed && "mr-3")} />
                    {!isSidebarCollapsed && <span>Settings</span>}
                </Button>

                <div className="h-px bg-white/5 my-2" />

                <Button
                    variant="ghost"
                    onClick={toggleSidebar}
                    className={cn(
                        "w-full justify-start text-muted-foreground hover:text-primary",
                        isSidebarCollapsed ? "px-2 justify-center" : "px-4"
                    )}
                >
                    {isSidebarCollapsed ? (
                        <ChevronRight className="h-5 w-5" />
                    ) : (
                        <>
                            <ChevronLeft className="h-5 w-5 mr-3" />
                            <span>Collapse</span>
                        </>
                    )}
                </Button>
            </div>
        </motion.aside>
    )
}
