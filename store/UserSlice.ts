import { StateCreator } from 'zustand'

type User = {
  email: string
  token: string
}

export type TUserProps = {
  user: User
  handleSaveUser: (param: User) => void
}

export const createUserSlice: StateCreator<TUserProps> = (set) => ({
  user: {
    email: '',
    token: '',
  },
  handleSaveUser: (param: User) => set({ user: param }),
})
