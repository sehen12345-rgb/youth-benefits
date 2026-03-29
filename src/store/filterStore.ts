import { create } from 'zustand';
import { FilterState, BenefitCategory, HousingType, EmploymentStatus } from '@/types/benefit';

interface FilterStore extends FilterState {
  setCategories: (v: BenefitCategory[]) => void;
  setRegion: (v: string) => void;
  setAgeRange: (min: number, max: number) => void;
  setIncomeLimit: (v: number) => void;
  setHousingTypes: (v: HousingType[]) => void;
  setEmploymentTypes: (v: EmploymentStatus[]) => void;
  setStatus: (v: FilterState['status']) => void;
  setSortBy: (v: FilterState['sortBy']) => void;
  reset: () => void;
}

const defaultFilter: FilterState = {
  categories: [],
  region: '전국',
  minAge: 19,
  maxAge: 34,
  incomeLimit: 200,
  housingTypes: [],
  employmentTypes: [],
  status: 'all',
  sortBy: 'popular',
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...defaultFilter,
  setCategories: (v) => set({ categories: v }),
  setRegion: (v) => set({ region: v }),
  setAgeRange: (min, max) => set({ minAge: min, maxAge: max }),
  setIncomeLimit: (v) => set({ incomeLimit: v }),
  setHousingTypes: (v) => set({ housingTypes: v }),
  setEmploymentTypes: (v) => set({ employmentTypes: v }),
  setStatus: (v) => set({ status: v }),
  setSortBy: (v) => set({ sortBy: v }),
  reset: () => set(defaultFilter),
}));
