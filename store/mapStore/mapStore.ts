import { create } from 'zustand'
import type { TMap } from './MapSlice'
import { createMapSlice } from './MapSlice'

const useMapBoundStore = create<TMap>()((...a) => ({
  ...createMapSlice(...a),
}))

export default useMapBoundStore
