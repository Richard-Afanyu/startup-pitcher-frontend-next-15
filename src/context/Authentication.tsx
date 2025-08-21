import { create } from "zustand";

interface AuthType {
  current: boolean;
  setCurrent: () => void;
}

export const useAuthentication = create<AuthType>((set) => ({
  current: false,
  setCurrent: () => {
    set((state) => ({ current: !state.current }));
  },
}));
