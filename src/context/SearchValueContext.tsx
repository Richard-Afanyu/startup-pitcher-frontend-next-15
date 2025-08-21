import { create } from "zustand";

interface SearchValueType {
  searchValue: string;
  setSearchValue: (e: React.ChangeEvent<HTMLInputElement>) => void;
  clearSearchValue: () => void;
}

export const useSearchValueContext = create<SearchValueType>((set) => ({
  searchValue: "",
  setSearchValue: (e) => {
    set((state) => ({ searchValue: e.target.value }));
  },
  clearSearchValue: () => {
    set((state) => ({ searchValue: "" }));
  },
}));
