import React from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { ShortcutModal } from '../dashboard/ShortcutModal'

interface LayoutProps {
    children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/30 relative overflow-hidden">
            {/* Background Effects */}
            <div className="fixed inset-0 mesh-gradient opacity-25 pointer-events-none" />
            <div className="fixed inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] pointer-events-none opacity-50" />

            <Header />

            <div className="flex flex-1 relative z-10">
                <Sidebar />
                <main className="flex-1 overflow-x-hidden">
                    <div className="container mx-auto p-4 md:p-8 max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {children}
                    </div>
                </main>
            </div>

            <ShortcutModal />
        </div>
    )
}
