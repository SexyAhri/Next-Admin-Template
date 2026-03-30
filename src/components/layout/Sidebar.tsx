"use client";

import {
  AppstoreOutlined,
  DashboardOutlined,
  SettingOutlined,
  TableOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Layout, Menu, theme } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MenuProps } from "antd";
import type { ReactNode } from "react";
import {
  getPrimaryNavigation,
  getSelectedNavigationKey,
  siteConfig,
  uiConfig,
  type NavigationIconKey,
} from "@/config";
import { useAuthStore } from "@/store";

const { Sider } = Layout;

const iconMap: Record<NavigationIconKey, ReactNode> = {
  dashboard: <DashboardOutlined />,
  user: <UserOutlined />,
  settings: <SettingOutlined />,
  table: <TableOutlined />,
};

export function Sidebar() {
  const pathname = usePathname();
  const { token } = theme.useToken();
  const { user } = useAuthStore();
  const navigationItems: Required<MenuProps>["items"] = getPrimaryNavigation(user?.role).map(
    (item) => ({
      key: item.href,
      icon: iconMap[item.icon],
      label: <Link href={item.href}>{item.title}</Link>,
    }),
  );

  return (
    <Sider
      width={uiConfig.layout.sidebarWidth}
      breakpoint="lg"
      collapsedWidth={0}
      style={{
        background: token.colorBgElevated,
        borderRight: `1px solid ${token.colorBorderSecondary}`,
      }}
    >
      <div
        style={{
          height: uiConfig.layout.headerHeight,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "0 20px",
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: uiConfig.radius.soft,
            background: `linear-gradient(135deg, ${uiConfig.color.primary} 0%, ${uiConfig.color.primarySoft} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 18,
            boxShadow: uiConfig.shadow.brand,
          }}
        >
          <AppstoreOutlined />
        </div>
        <div>
          <div
            style={{
              color: token.colorText,
              fontSize: 16,
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              color: token.colorTextTertiary,
              fontSize: 12,
              marginTop: 2,
            }}
          >
            {siteConfig.tagline}
          </div>
        </div>
      </div>

      <Menu
        mode="inline"
        selectedKeys={[getSelectedNavigationKey(pathname)]}
        items={navigationItems}
        style={{
          background: "transparent",
          borderInlineEnd: 0,
          padding: 12,
        }}
      />
    </Sider>
  );
}
