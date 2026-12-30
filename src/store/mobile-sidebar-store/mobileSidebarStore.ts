import { create } from "zustand";

interface MobileSidebarState {
  mobileOpen: boolean;
  toggle: () => void;
  close: () => void;
}

const useMobileSidebarStore = create<MobileSidebarState>((set) => ({
  mobileOpen: false,
  toggle: () => set((state) => ({ mobileOpen: !state.mobileOpen })),
  close: () => set({ mobileOpen: false }),
}));

export default useMobileSidebarStore;
