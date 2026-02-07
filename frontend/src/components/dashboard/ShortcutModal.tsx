import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { useAppStore } from '@/store/appStore'
import { useKeyboardShortcuts } from '@/hooks'
import { Kbd } from '@/components/ui/kbd'

export function ShortcutModal() {
    const { isShortcutModalOpen, setShortcutModalOpen } = useAppStore()
    const shortcuts = useKeyboardShortcuts()

    return (
        <Dialog open={isShortcutModalOpen} onOpenChange={setShortcutModalOpen}>
            <DialogContent className="max-w-2xl bg-background/80 backdrop-blur-xl border-white/10">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-light">
                        Keyboard <span className="text-primary font-bold">Shortcuts</span>
                    </DialogTitle>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                    {shortcuts.map((shortcut) => (
                        <div
                            key={shortcut.key}
                            className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors border border-white/5"
                        >
                            <span className="text-sm text-muted-foreground font-medium">
                                {shortcut.description}
                            </span>
                            <div className="flex gap-1">
                                {shortcut.ctrl && <Kbd>Ctrl</Kbd>}
                                {shortcut.shift && <Kbd>Shift</Kbd>}
                                {shortcut.alt && <Kbd>Alt</Kbd>}
                                <Kbd>{shortcut.key === ' ' ? 'Space' : shortcut.key.toUpperCase()}</Kbd>
                            </div>
                        </div>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    )
}
