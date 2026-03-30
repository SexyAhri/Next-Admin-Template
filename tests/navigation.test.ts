import { describe, expect, it } from "vitest";
import {
  canAccessRoute,
  getFirstAccessibleRoute,
  getPrimaryNavigation,
  getRouteConfig,
  siteConfig,
} from "@/config";

describe("navigation config", () => {
  it("filters sidebar items by role", () => {
    expect(getPrimaryNavigation("viewer").map((item) => item.href)).toEqual([
      "/dashboard",
      "/profile",
    ]);
    expect(getPrimaryNavigation("admin").map((item) => item.href)).toEqual([
      "/dashboard",
      "/profile",
      "/settings",
      "/crud-demo",
    ]);
  });

  it("resolves access and fallback routes", () => {
    expect(canAccessRoute("/settings", "viewer")).toBe(false);
    expect(canAccessRoute("/profile", "viewer")).toBe(true);
    expect(getFirstAccessibleRoute("viewer")).toBe("/dashboard");
    expect(getFirstAccessibleRoute()).toBe(siteConfig.defaultRoute);
  });

  it("matches nested paths to the configured route", () => {
    expect(getRouteConfig("/crud-demo/detail")?.href).toBe("/crud-demo");
  });
});
