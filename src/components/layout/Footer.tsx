"use client";

import { Layout, theme } from "antd";
import { siteConfig } from "@/config";

const { Footer: AntFooter } = Layout;

export function Footer() {
  const { token } = theme.useToken();

  return (
    <AntFooter
      style={{
        textAlign: "center",
        padding: "14px 24px 18px",
        background: "transparent",
        color: token.colorTextTertiary,
        fontSize: 12,
      }}
    >
      {siteConfig.name}. {siteConfig.footerLabel}
    </AntFooter>
  );
}
