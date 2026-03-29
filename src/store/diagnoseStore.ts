import { create } from 'zustand';
import { UserProfile } from '@/types/benefit';

interface DiagnoseStore {
  step: number;
  profile: Partial<UserProfile>;
  setStep: (n: number) => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  reset: () => void;
}

export const useDiagnoseStore = create<DiagnoseStore>((set) => ({
  step: 0,
  profile: {},
  setStep: (n) => set({ step: n }),
  updateProfile: (data) => set((s) => ({ profile: { ...s.profile, ...data } })),
  reset: () => set({ step: 0, profile: {} }),
}));
