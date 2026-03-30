"use client";

import { useEffect } from "react";
import { Layout, Spin, theme } from "antd";
import { usePathname, useRouter } from "next/navigation";
import { Footer, Header, NoPermissionCard, Sidebar } from "@/components";
import { canAccessRoute, getFirstAccessibleRoute, uiConfig } from "@/config";
import { useAuthStore, useSettingsStore } from "@/store";

const { Content } = Layout;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { token } = theme.useToken();
  const { hasHydrated, isAuthenticated, user } = useAuthStore();
  const { contentDensity, showFooter, animationsEnabled } = useSettingsStore(
    (state) => state.settings,
  );

  useEffect(() => {
    if (hasHydrated && !isAuthenticated) {
      router.replace("/login");
    }
  }, [hasHydrated, isAuthenticated, router]);

  useEffect(() => {
    if (hasHydrated && isAuthenticated && !canAccessRoute(pathname, user?.role)) {
      router.replace(getFirstAccessibleRoute(user?.role));
    }
  }, [hasHydrated, isAuthenticated, pathname, router, user?.role]);

  if (!hasHydrated || !isAuthenticated) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: token.colorBgLayout,
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (!canAccessRoute(pathname, user?.role)) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: uiConfig.spacing.pageSection,
          background: token.colorBgLayout,
        }}
      >
        <div style={{ width: "100%", maxWidth: 720 }}>
          <NoPermissionCard
            actionText="Go to available page"
            onAction={() => router.replace(getFirstAccessibleRoute(user?.role))}
          />
        </div>
      </div>
    );
  }

  const contentPadding =
    contentDensity === "compact"
      ? uiConfig.spacing.section
      : uiConfig.spacing.pageSection;
  const contentStyle =
    uiConfig.layout.contentWidth === "contained"
      ? {
          width: "100%",
          maxWidth: uiConfig.layout.pageMaxWidth,
          margin: "0 auto",
        }
      : {
          width: "100%",
        };

  return (
    <Layout style={{ minHeight: "100vh", background: token.colorBgLayout }}>
      <Sidebar />
      <Layout style={{ background: token.colorBgLayout }}>
        <Header />
        <Content style={{ padding: contentPadding }}>
          <div
            className={animationsEnabled ? "page-content" : undefined}
            style={contentStyle}
          >
            {children}
          </div>
        </Content>
        {showFooter ? <Footer /> : null}
      </Layout>
    </Layout>
  );
}
