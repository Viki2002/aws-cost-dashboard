import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ThemeMode, TabId } from '@/types'

interface AppStore {
    // Theme
    theme: ThemeMode
    setTheme: (theme: ThemeMode) => void
    toggleTheme: () => void

    // Navigation
    activeTab: TabId
    setActiveTab: (tab: TabId) => void

    // Refresh state
    isRefreshing: boolean
    setIsRefreshing: (value: boolean) => void
    lastRefresh: Date | null
    setLastRefresh: (date: Date) => void

    // Modals
    isShortcutModalOpen: boolean
    setShortcutModalOpen: (value: boolean) => void

    // Sidebar
    isSidebarCollapsed: boolean
    setSidebarCollapsed: (value: boolean) => void
    toggleSidebar: () => void
}

export const useAppStore = create<AppStore>()(
    persist(
        (set) => ({
            // Theme
            theme: 'dark',
            setTheme: (theme) => {
                set({ theme })
                if (theme === 'dark') {
                    document.documentElement.classList.add('dark')
                    document.documentElement.classList.remove('light')
                } else {
                    document.documentElement.classList.add('light')
                    document.documentElement.classList.remove('dark')
                }
            },
            toggleTheme: () => {
                set((state) => {
                    const newTheme = state.theme === 'dark' ? 'light' : 'dark'
                    if (newTheme === 'dark') {
                        document.documentElement.classList.add('dark')
                        document.documentElement.classList.remove('light')
                    } else {
                        document.documentElement.classList.add('light')
                        document.documentElement.classList.remove('dark')
                    }
                    return { theme: newTheme }
                })
            },

            // Navigation
            activeTab: 'overview',
            setActiveTab: (tab) => set({ activeTab: tab }),

            // Refresh state
            isRefreshing: false,
            setIsRefreshing: (value) => set({ isRefreshing: value }),
            lastRefresh: null,
            setLastRefresh: (date) => set({ lastRefresh: date }),

            // Modals
            isShortcutModalOpen: false,
            setShortcutModalOpen: (value) => set({ isShortcutModalOpen: value }),

            // Sidebar
            isSidebarCollapsed: false,
            setSidebarCollapsed: (value) => set({ isSidebarCollapsed: value }),
            toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
        }),
        {
            name: 'aws-cost-dashboard-storage',
            partialize: (state) => ({
                theme: state.theme,
                isSidebarCollapsed: state.isSidebarCollapsed,
            }),
        }
    )
)
