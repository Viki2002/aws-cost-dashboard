import { useEffect, useCallback } from 'react'
import { useAppStore } from '@/store/appStore'
import { useRefreshCostData } from './useCostData'
import type { TabId } from '@/types'

interface Shortcut {
    key: string
    ctrl?: boolean
    shift?: boolean
    alt?: boolean
    description: string
    action: () => void
}

export function useKeyboardShortcuts() {
    const {
        setActiveTab,
        toggleTheme,
        setShortcutModalOpen,
        isShortcutModalOpen
    } = useAppStore()
    const refreshData = useRefreshCostData()

    const shortcuts: Shortcut[] = [
        {
            key: '?',
            shift: true,
            description: 'Show keyboard shortcuts',
            action: () => setShortcutModalOpen(!isShortcutModalOpen),
        },
        {
            key: 'r',
            description: 'Refresh data',
            action: () => refreshData(),
        },
        {
            key: 'd',
            description: 'Toggle dark mode',
            action: () => toggleTheme(),
        },
        {
            key: '1',
            description: 'Go to Overview',
            action: () => setActiveTab('overview'),
        },
        {
            key: '2',
            description: 'Go to Trends',
            action: () => setActiveTab('trends'),
        },
        {
            key: '3',
            description: 'Go to Services',
            action: () => setActiveTab('services'),
        },
        {
            key: '4',
            description: 'Go to Optimization',
            action: () => setActiveTab('optimization'),
        },
        {
            key: '5',
            description: 'Go to Anomalies',
            action: () => setActiveTab('anomalies'),
        },
        {
            key: '6',
            description: 'Go to Budgets',
            action: () => setActiveTab('budgets'),
        },
        {
            key: 'Escape',
            description: 'Close modal',
            action: () => setShortcutModalOpen(false),
        },
    ]

    const handleKeyDown = useCallback(
        (event: KeyboardEvent) => {
            // Ignore if user is typing in an input
            if (
                event.target instanceof HTMLInputElement ||
                event.target instanceof HTMLTextAreaElement
            ) {
                return
            }

            for (const shortcut of shortcuts) {
                const keyMatch = event.key.toLowerCase() === shortcut.key.toLowerCase()
                const ctrlMatch = shortcut.ctrl ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey
                const shiftMatch = shortcut.shift ? event.shiftKey : !event.shiftKey
                const altMatch = shortcut.alt ? event.altKey : !event.altKey

                if (keyMatch && ctrlMatch && shiftMatch && altMatch) {
                    event.preventDefault()
                    shortcut.action()
                    return
                }
            }
        },
        [shortcuts]
    )

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [handleKeyDown])

    return shortcuts
}

export const TAB_CONFIG: { id: TabId; label: string; shortcut: string }[] = [
    { id: 'overview', label: 'Overview', shortcut: '1' },
    { id: 'trends', label: 'Trends', shortcut: '2' },
    { id: 'services', label: 'Services', shortcut: '3' },
    { id: 'optimization', label: 'Optimization', shortcut: '4' },
    { id: 'anomalies', label: 'Anomalies', shortcut: '5' },
    { id: 'budgets', label: 'Budgets', shortcut: '6' },
]
