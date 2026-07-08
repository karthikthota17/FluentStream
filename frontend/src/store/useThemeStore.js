import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("fluentstream-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("fluentstream-theme", theme);
    set({ theme });
  },
}));
