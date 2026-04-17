import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface AppStore {
    // Theme lives at top level so it's always defined before rehydration
    theme: 'light' | 'dark' | 'system';
    setTheme: (theme: 'light' | 'dark' | 'system') => void;
    settingsOpen: boolean;
    setSettingsOpen: (open: boolean) => void;
}

export const useAppStore = create<AppStore>()(
    devtools(
        persist(
            (set) => ({
                theme: 'system',
                setTheme: (theme) => set({ theme }),
                settingsOpen: false,
                setSettingsOpen: (open) => set({ settingsOpen: open }),
            }),
            { name: 'foundry-starter-store' }
        )
    )
);
