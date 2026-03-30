"use client";

import {
  LogoutOutlined,
  MoonOutlined,
  SunOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { App, Avatar, Breadcrumb, Dropdown, Layout, Space, Switch, theme } from "antd";
import { useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "@/app/providers";
import { getBreadcrumbTrail, getPageTitle, siteConfig, uiConfig } from "@/config";
import { useAuthStore, useSettingsStore } from "@/store";

const { Header: AntHeader } = Layout;

function getBreadcrumbItems(pathname: string) {
  const items = getBreadcrumbTrail(pathname);

  return items.map((item, index) => ({
    title:
      index === items.length - 1 ? (
        item.title
      ) : (
        <Link href={item.href} style={{ color: "inherit" }}>
          {item.title}
        </Link>
      ),
  }));
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { token } = theme.useToken();
  const { message, modal } = App.useApp();
  const { themeMode, setThemeMode } = useTheme();
  const { user, logout } = useAuthStore();
  const { showBreadcrumb } = useSettingsStore((state) => state.settings);
  const switchRef = useRef<HTMLSpanElement>(null);

  const userMenuItems = [
    { key: "profile", icon: <UserOutlined />, label: "Profile" },
    { type: "divider" as const },
    { key: "logout", icon: <LogoutOutlined />, label: "Sign out" },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    if (key === "profile") {
      router.push("/profile");
      return;
    }

    if (key === "logout") {
      modal.confirm({
        title: siteConfig.auth.messages.signOutTitle,
        content: siteConfig.auth.messages.signOutDescription,
        okText: siteConfig.auth.messages.signOutConfirmText,
        cancelText: siteConfig.auth.messages.signOutCancelText,
        onOk: () => {
          logout();
          message.success(siteConfig.auth.messages.signedOut);
          router.replace("/login");
        },
      });
    }
  };

  const createRipple = (x: number, y: number, toLight: boolean) => {
    const rippleContainer = document.createElement("div");
    rippleContainer.style.cssText = `
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 99999;
      overflow: hidden;
    `;

    const rippleColor = toLight
      ? uiConfig.color.rippleLight
      : uiConfig.color.rippleDark;

    for (let index = 0; index < 3; index += 1) {
      const ripple = document.createElement("div");
      ripple.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: 0;
        height: 0;
        border-radius: 999px;
        transform: translate(-50%, -50%);
        border: 2px solid ${rippleColor};
        box-shadow: 0 0 16px ${rippleColor};
        animation: ripple-wave 0.7s ease-out forwards;
        animation-delay: ${index * 0.12}s;
      `;
      rippleContainer.appendChild(ripple);
    }

    document.body.appendChild(rippleContainer);

    window.setTimeout(() => {
      rippleContainer.remove();
    }, 1000);
  };

  const handleThemeChange = async (checked: boolean) => {
    const nextTheme = checked ? "dark" : "light";
    const toLight = nextTheme === "light";
    const switchElement = switchRef.current;
    const switchRect = switchElement?.getBoundingClientRect();
    const x = switchRect ? switchRect.left + switchRect.width / 2 : window.innerWidth / 2;
    const y = switchRect ? switchRect.top + switchRect.height / 2 : 0;

    createRipple(x, y, toLight);

    const transitionDocument = document as Document & {
      startViewTransition?: (
        callback: () => void,
      ) => {
        ready: Promise<void>;
      };
    };

    if (!transitionDocument.startViewTransition) {
      setThemeMode(nextTheme);
      return;
    }

    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    document.documentElement.style.setProperty("--theme-x", `${x}px`);
    document.documentElement.style.setProperty("--theme-y", `${y}px`);
    document.documentElement.style.setProperty("--theme-r", `${maxRadius}px`);

    const transition = transitionDocument.startViewTransition(() => {
      setThemeMode(nextTheme);
    });

    await transition.ready;
  };

  return (
    <AntHeader
      style={{
        height: uiConfig.layout.headerHeight,
        padding: `0 ${uiConfig.spacing.pageSection}px`,
        background: token.colorBgContainer,
        borderBottom: `1px solid ${token.colorBorderSecondary}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        {showBreadcrumb ? (
          <Breadcrumb items={getBreadcrumbItems(pathname)} />
        ) : (
          <div style={{ color: token.colorText, fontSize: 18, fontWeight: 600 }}>
            {getPageTitle(pathname)}
          </div>
        )}
      </div>

      <Space size="middle">
        <span ref={switchRef}>
          <Switch
            checkedChildren={<MoonOutlined />}
            unCheckedChildren={<SunOutlined />}
            checked={themeMode === "dark"}
            onChange={handleThemeChange}
          />
        </span>
        <Dropdown
          menu={{ items: userMenuItems, onClick: handleMenuClick }}
          placement="bottomRight"
        >
          <Space style={{ cursor: "pointer" }}>
            <Avatar
              size="small"
              src={user?.avatar || undefined}
              style={{ backgroundColor: token.colorPrimary }}
            >
              {(user?.name || siteConfig.name.charAt(0)).charAt(0).toUpperCase()}
            </Avatar>
            <span style={{ color: token.colorText }}>
              {user?.name || siteConfig.workspaceLabel}
            </span>
          </Space>
        </Dropdown>
      </Space>
    </AntHeader>
  );
}
