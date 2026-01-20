import { create } from 'zustand';

interface AppState {
    soundEnabled: boolean;
    toggleSound: () => void;
    playSfx: (id: string) => void;
    // 3D Scene state
    sceneMode: 'home' | 'philosophy' | 'booking';
    setSceneMode: (mode: 'home' | 'philosophy' | 'booking') => void;
    isLoaded: boolean;
    setIsLoaded: (loaded: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
    soundEnabled: false, // Default off, user enables
    toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
    playSfx: (id) => {
        // Placeholder for triggering SFX if we want to channel it through store, 
        // or we can subscribe in SoundManager.
    },
    sceneMode: 'home',
    setSceneMode: (mode) => set({ sceneMode: mode }),
    isLoaded: false,
    setIsLoaded: (loaded) => set({ isLoaded: loaded }),
}));
