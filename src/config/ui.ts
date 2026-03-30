export const uiConfig = {
  radius: {
    card: 16,
    soft: 12,
    inner: 10,
  },
  layout: {
    sidebarWidth: 280,
    headerHeight: 64,
    contentWidth: "fluid" as "fluid" | "contained",
    pageMaxWidth: 1440,
    authHeroMaxWidth: 560,
    drawerWidth: 560,
  },
  spacing: {
    pageSection: 24,
    block: 20,
    section: 16,
    compact: 12,
    tight: 8,
  },
  form: {
    contentMaxWidth: 520,
    searchFieldWidth: {
      wide: 240,
      default: 180,
    },
  },
  minHeight: {
    state: 280,
    compactState: 160,
  },
  color: {
    primary: "#1677ff",
    primarySoft: "#69a5ff",
    primaryHero: "#6aa7ff",
    info: "#13c2c2",
    success: "#52c41a",
    warning: "#fa8c16",
    accent: "#722ed1",
    rippleLight: "rgba(22, 119, 255, 0.45)",
    rippleDark: "rgba(255, 255, 255, 0.4)",
  },
  shadow: {
    brand: "0 12px 24px rgba(22, 119, 255, 0.22)",
    hero: "0 18px 40px rgba(22, 119, 255, 0.28)",
  },
  tag: {
    status: {
      active: "green",
      success: "green",
      online: "green",
      pending: "gold",
      warning: "orange",
      error: "red",
      inactive: "default",
      offline: "default",
      draft: "blue",
    },
    type: {
      primary: "blue",
      secondary: "purple",
      info: "cyan",
      default: "default",
    },
  },
} as const;
