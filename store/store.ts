import { create } from 'zustand'
import type { ThemeState } from './ThemeSlice'
import { createThemeSlice } from './ThemeSlice'
import type { TUserProps } from './UserSlice'
import { createUserSlice } from './UserSlice'

const useBoundStore = create<TUserProps & ThemeState>()((...a) => ({
  ...createUserSlice(...a),
  ...createThemeSlice(...a),
}))

export default useBoundStore
