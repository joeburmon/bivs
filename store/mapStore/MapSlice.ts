import { StateCreator } from 'zustand'

export type TMap = {
  mapItem: {}
  currLocation: { lat: number; lon: number }
  handleClickMapItem: (param: any) => void
  setCurrLocation: (param: any) => void
}

export const createMapSlice: StateCreator<TMap> = (set) => ({
  mapItem: {},
  currLocation: { lat: 0, lon: 0 },
  handleClickMapItem: (param: any) => set({ mapItem: param }),
  setCurrLocation: (param: any) => set({ currLocation: param }),
})
