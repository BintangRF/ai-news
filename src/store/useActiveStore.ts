import { create } from "zustand";

type ActiveSectionProps = {
  activeSection: string;
  setActiveSection: (id: string) => void;
};

export const useActiveStore = create<ActiveSectionProps>((set) => ({
  activeSection: "home",
  setActiveSection: (id: string) => set({ activeSection: id }),
}));
