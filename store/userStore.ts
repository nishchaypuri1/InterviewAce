import { create } from "zustand"
import { Profile } from "@/types/user"

interface UserState {
  profile: Profile | null
  isLoading: boolean
  setProfile: (profile: Profile) => void
  updateProfile: (updates: Partial<Profile>) => void
  clearProfile: () => void
  setLoading: (loading: boolean) => void
}

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  isLoading: false,

  setProfile: (profile) => set({ profile }),
  updateProfile: (updates) =>
    set((state) => ({
      profile: state.profile ? { ...state.profile, ...updates } : null
    })),
  clearProfile: () => set({ profile: null }),
  setLoading: (isLoading) => set({ isLoading })
}))