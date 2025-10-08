import { darkTheme, lightTheme } from '@/utils/theme'
import type { MD3Theme } from 'react-native-paper'
import { StateCreator } from 'zustand'

export type ThemeState = {
  theme: MD3Theme
  isDark: boolean
  toggleTheme: () => void
}

export const createThemeSlice: StateCreator<ThemeState> = (set) => ({
  theme: lightTheme,
  isDark: false,
  toggleTheme: () =>
    set((state) => {
      const newIsDark = !state.isDark
      return {
        isDark: newIsDark,
        theme: newIsDark ? darkTheme : lightTheme,
      }
    }),
})
