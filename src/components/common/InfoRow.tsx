"use client";

import { theme } from "antd";
import type { ReactNode } from "react";

interface InfoRowProps {
  label: ReactNode;
  value: ReactNode;
}

export function InfoRow({ label, value }: InfoRowProps) {
  const { token } = theme.useToken();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: 16,
        padding: "10px 0",
        borderBottom: `1px solid ${token.colorBorderSecondary}`,
      }}
    >
      <span style={{ color: token.colorTextSecondary }}>{label}</span>
      <span style={{ color: token.colorText, fontWeight: 500, textAlign: "right" }}>
        {value}
      </span>
    </div>
  );
}
