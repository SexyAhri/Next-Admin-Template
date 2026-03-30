"use client";

import { App, ConfigProvider, theme } from "antd";
import enUS from "antd/locale/en_US";
import zhCN from "antd/locale/zh_CN";
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { uiConfig } from "@/config";
import { useSettingsStore } from "@/store/settings";

type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "admin-template-theme";
const themeListeners = new Set<() => void>();
let themeSnapshot: ThemeMode = "light";

function readStoredThemeMode(): ThemeMode {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function emitThemeChange() {
  themeListeners.forEach((listener) => listener());
}

function syncThemeSnapshot() {
  const nextTheme = readStoredThemeMode();
  if (themeSnapshot !== nextTheme) {
    themeSnapshot = nextTheme;
    emitThemeChange();
  }
}

function subscribeThemeMode(listener: () => void) {
  themeListeners.add(listener);

  if (typeof window !== "undefined") {
    queueMicrotask(syncThemeSnapshot);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        syncThemeSnapshot();
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      themeListeners.delete(listener);
      window.removeEventListener("storage", handleStorage);
    };
  }

  return () => {
    themeListeners.delete(listener);
  };
}

function getThemeSnapshot() {
  return themeSnapshot;
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

function updateThemeMode(mode: ThemeMode) {
  themeSnapshot = mode;

  if (typeof window !== "undefined") {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  }

  emitThemeChange();
}

const ThemeContext = createContext<{
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}>({
  themeMode: "light",
  setThemeMode: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export function Providers({ children }: { children: ReactNode }) {
  const themeMode = useSyncExternalStore(
    subscribeThemeMode,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const { language, contentDensity } = useSettingsStore((state) => state.settings);

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
  }, [themeMode]);

  const locale = language === "zh-CN" ? zhCN : enUS;
  const componentSize = contentDensity === "compact" ? "small" : "middle";

  const lightTheme = useMemo(
    () => ({
      algorithm: theme.defaultAlgorithm,
      token: {
        colorPrimary: uiConfig.color.primary,
        colorBgLayout: "#eff3f9",
        colorBgContainer: "#ffffff",
        colorBgElevated: "#ffffff",
        colorBorderSecondary: "#e5ecf5",
        colorText: "#132238",
        colorTextSecondary: "#53657d",
        colorTextTertiary: "#8391a4",
        borderRadius: uiConfig.radius.soft,
      },
      components: {
        Layout: {
          siderBg: "#0f172a",
        },
      },
    }),
    [],
  );

  const darkTheme = useMemo(
    () => ({
      algorithm: theme.darkAlgorithm,
      token: {
        colorPrimary: "#4f8cff",
        colorBgLayout: "#0b1120",
        colorBgContainer: "#111a2c",
        colorBgElevated: "#16223a",
        colorBorderSecondary: "#23304a",
        colorText: "#e7edf7",
        colorTextSecondary: "#a7b3c7",
        colorTextTertiary: "#7f8aa1",
        borderRadius: uiConfig.radius.soft,
      },
      components: {
        Layout: {
          siderBg: "#09101d",
        },
      },
    }),
    [],
  );

  return (
    <ConfigProvider
      locale={locale}
      componentSize={componentSize}
      theme={themeMode === "dark" ? darkTheme : lightTheme}
    >
      <ThemeContext.Provider value={{ themeMode, setThemeMode: updateThemeMode }}>
        <App>{children}</App>
      </ThemeContext.Provider>
    </ConfigProvider>
  );
}
