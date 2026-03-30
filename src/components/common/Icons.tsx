"use client";

import {
  AppstoreOutlined,
  DashboardOutlined,
  FileTextOutlined,
  NotificationOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import type { ReactNode } from "react";

const iconMap = {
  AppstoreOutlined,
  DashboardOutlined,
  FileTextOutlined,
  NotificationOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} as const;

export type IconName = keyof typeof iconMap;

export function renderIcon(name?: IconName): ReactNode {
  const IconComponent = name ? iconMap[name] : AppstoreOutlined;
  return <IconComponent />;
}

export function getIconNames(): IconName[] {
  return Object.keys(iconMap) as IconName[];
}
