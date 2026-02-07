import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Menu,
    Moon,
    Sun,
    RefreshCcw,
    Cloud,
    HelpCircle,
    Command,
    Download
} from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import { useRefreshCostData } from '@/hooks'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

export function Header() {
    const {
        theme,
        toggleTheme,
        lastRefresh,
        isRefreshing,
        toggleSidebar,
        setShortcutModalOpen
    } = useAppStore()

    const refreshData = useRefreshCostData()
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleExport = () => {
        window.print()
    }

    return (
        <header
            className={cn(
                "sticky top-0 z-40 w-full transition-all duration-200 border-b border-white/5 no-print",
                scrolled
                    ? "bg-background/80 backdrop-blur-md shadow-glass-sm"
                    : "bg-transparent backdrop-blur-sm"
            )}
        >
            <div className="flex h-16 items-center justify-between px-6">
                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleSidebar}
                        className="md:hidden"
                    >
                        <Menu className="h-5 w-5" />
                    </Button>

                    <div className="flex items-center gap-2">
                        <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF9900] to-[#FF6600] shadow-glow">
                            <Cloud className="h-5 w-5 text-white" />
                        </div>
                        <span className="hidden text-lg font-bold tracking-tight md:inline-block">
                            AWS <span className="text-secondary-foreground font-light">Intelligence</span>
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <div className="hidden md:flex items-center px-3 py-1.5 rounded-lg bg-secondary/50 border border-white/5 text-xs text-muted-foreground">
                        <Command className="h-3 w-3 mr-2" />
                        <span>Search resources...</span>
                        <span className="ml-4 px-1.5 py-0.5 rounded bg-background/50 border border-white/10 font-mono text-[10px]">Ctrl+K</span>
                    </div>

                    <div className="h-6 w-px bg-white/10 hidden md:block" />

                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div className="hidden md:flex flex-col items-end text-xs text-muted-foreground mr-2">
                                    <span>Last updated</span>
                                    <span className="font-mono text-primary/80">
                                        {lastRefresh ? format(lastRefresh, 'HH:mm:ss') : '--:--:--'}
                                    </span>
                                </div>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Data auto-refreshes every 5m</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={refreshData}
                        disabled={isRefreshing}
                        className={cn("relative", isRefreshing && "cursor-not-allowed")}
                        title="Refresh Data"
                    >
                        <RefreshCcw
                            className={cn(
                                "h-5 w-5 transition-all",
                                isRefreshing && "animate-spin text-primary"
                            )}
                        />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleExport}
                        className="hidden md:flex"
                        title="Export to PDF"
                    >
                        <Download className="h-5 w-5" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShortcutModalOpen(true)}
                        className="hidden md:flex"
                        title="Shortcuts"
                    >
                        <HelpCircle className="h-5 w-5" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="relative overflow-hidden"
                        title="Toggle Theme"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={theme}
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: 20, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                {theme === 'dark' ? (
                                    <Sun className="h-5 w-5" />
                                ) : (
                                    <Moon className="h-5 w-5" />
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </Button>

                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-purple-500 p-[2px] cursor-pointer hover:shadow-glow transition-all">
                        <div className="h-full w-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                            <img src="https://ui-avatars.com/api/?name=Admin+User&background=random" alt="User" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}
