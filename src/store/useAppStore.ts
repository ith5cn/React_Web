import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

export type Locale = 'zh-CN' | 'en-US'

interface AppState {
  primaryColor: string
  locale: Locale
  counter: number
  setPrimaryColor: (color: string) => void
  setLocale: (locale: Locale) => void
  increaseCounter: () => void
  resetCounter: () => void
}

const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        primaryColor: '#1677ff',
        locale: 'zh-CN',
        counter: 0,
        setPrimaryColor: (color) => set({ primaryColor: color }),
        setLocale: (locale) => set({ locale }),
        increaseCounter: () => set((state) => ({ counter: state.counter + 1 })),
        resetCounter: () => set({ counter: 0 }),
      }),
      {
        name: 'app-storage',
        partialize: (state) => ({
          primaryColor: state.primaryColor,
          locale: state.locale,
          counter: state.counter,
        }),
      },
    ),
  ),
)

export default useAppStore
