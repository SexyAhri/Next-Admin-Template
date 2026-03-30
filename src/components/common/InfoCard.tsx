"use client";

import { Card, theme } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

interface InfoCardProps {
  title: string;
  icon: ReactNode;
  color?: string;
  items: ReadonlyArray<{ label: string; value: string | number }>;
}

export function InfoCard({
  title,
  icon,
  color = uiConfig.color.primary,
  items,
}: InfoCardProps) {
  const { token } = theme.useToken();

  return (
    <Card
      size="small"
      style={{ borderRadius: uiConfig.radius.soft, height: "100%" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: uiConfig.spacing.section,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: uiConfig.radius.inner,
            background: `${color}15`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            color: color,
          }}
        >
          {icon}
        </div>
        <span
          style={{
            marginLeft: uiConfig.spacing.compact,
            color: token.colorText,
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          {title}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: uiConfig.spacing.compact,
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: `${uiConfig.spacing.tight}px ${uiConfig.spacing.compact}px`,
              background: token.colorFillQuaternary,
              borderRadius: uiConfig.spacing.tight,
            }}
          >
            <span style={{ color: token.colorTextSecondary, fontSize: 13 }}>
              {item.label}
            </span>
            <span
              style={{
                color: token.colorText,
                fontSize: 13,
                fontFamily: "monospace",
                fontWeight: 500,
                maxWidth: "60%",
                textAlign: "right",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
