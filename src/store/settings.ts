import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TemplateSettings } from "@/types";

interface SettingsStore {
  settings: TemplateSettings;
  updateSettings: (settings: Partial<TemplateSettings>) => void;
  resetSettings: () => void;
}

export const defaultTemplateSettings: TemplateSettings = {
  language: "en-US",
  contentDensity: "comfortable",
  showBreadcrumb: true,
  showFooter: true,
  animationsEnabled: true,
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: defaultTemplateSettings,
      updateSettings: (updates) =>
        set((state) => ({
          settings: { ...state.settings, ...updates },
        })),
      resetSettings: () => set({ settings: defaultTemplateSettings }),
    }),
    {
      name: "admin-template-settings",
    },
  ),
);
