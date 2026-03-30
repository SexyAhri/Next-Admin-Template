import type { UserRole } from "@/types";
import { siteConfig } from "./site";

export type NavigationIconKey = "dashboard" | "user" | "settings" | "table";

export interface NavigationItem {
  href: string;
  title: string;
  icon: NavigationIconKey;
  requiresAuth?: boolean;
  allowedRoles?: readonly UserRole[];
  showInSidebar?: boolean;
}

export interface BreadcrumbItem {
  title: string;
  href: string;
}

const allRoles: readonly UserRole[] = ["admin", "editor", "viewer"];

export const navigationConfig: NavigationItem[] = [
  {
    href: "/dashboard",
    title: "Dashboard",
    icon: "dashboard",
    requiresAuth: true,
    allowedRoles: allRoles,
  },
  {
    href: "/profile",
    title: "Profile",
    icon: "user",
    requiresAuth: true,
    allowedRoles: allRoles,
  },
  {
    href: "/settings",
    title: "Settings",
    icon: "settings",
    requiresAuth: true,
    allowedRoles: ["admin", "editor"],
  },
  {
    href: "/crud-demo",
    title: "CRUD Demo",
    icon: "table",
    requiresAuth: true,
    allowedRoles: ["admin", "editor"],
  },
];

export function canAccessNavigationItem(
  item: NavigationItem,
  role?: UserRole | null,
) {
  if (!item.requiresAuth) {
    return true;
  }

  if (!role) {
    return false;
  }

  return !item.allowedRoles || item.allowedRoles.includes(role);
}

export function getPrimaryNavigation(role?: UserRole | null) {
  return navigationConfig.filter(
    (item) => item.showInSidebar !== false && canAccessNavigationItem(item, role),
  );
}

export function getRouteConfig(pathname: string) {
  return [...navigationConfig]
    .sort((left, right) => right.href.length - left.href.length)
    .find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
}

export function getSelectedNavigationKey(pathname: string) {
  return getRouteConfig(pathname)?.href ?? siteConfig.defaultRoute;
}

export function getPageTitle(pathname: string) {
  return getRouteConfig(pathname)?.title ?? siteConfig.workspaceLabel;
}

export function canAccessRoute(pathname: string, role?: UserRole | null) {
  const route = getRouteConfig(pathname);
  return route ? canAccessNavigationItem(route, role) : true;
}

export function getFirstAccessibleRoute(role?: UserRole | null) {
  return (
    navigationConfig.find((item) => canAccessNavigationItem(item, role))?.href ??
    siteConfig.defaultRoute
  );
}

export function getBreadcrumbTrail(pathname: string): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    {
      title: siteConfig.workspaceLabel,
      href: siteConfig.defaultRoute,
    },
  ];

  const currentRoute = getRouteConfig(pathname);
  if (currentRoute && currentRoute.href !== siteConfig.defaultRoute) {
    items.push({
      title: currentRoute.title,
      href: currentRoute.href,
    });
  }

  return items;
}
