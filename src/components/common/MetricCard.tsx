"use client";

import { Card, Progress, theme } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

interface MetricCardProps {
  title: string;
  value: string | number;
  suffix?: string;
  icon: ReactNode;
  percent?: number;
  color?: string;
}

export function MetricCard({
  title,
  value,
  suffix,
  icon,
  percent = 0,
  color = uiConfig.color.primary,
}: MetricCardProps) {
  const { token } = theme.useToken();

  return (
    <Card
      size="small"
      style={{
        borderRadius: uiConfig.radius.soft,
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: uiConfig.spacing.compact,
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
            color: token.colorTextSecondary,
            fontSize: 14,
          }}
        >
          {title}
        </span>
      </div>

      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: token.colorText,
          fontFamily: "monospace",
        }}
      >
        {value}
        <span
          style={{
            fontSize: 14,
            color: token.colorTextSecondary,
            marginLeft: 4,
            fontWeight: 400,
          }}
        >
          {suffix}
        </span>
      </div>

      <Progress
        percent={percent}
        showInfo={false}
        strokeColor={color}
        railColor={token.colorBorderSecondary}
        style={{ marginTop: uiConfig.spacing.compact }}
        size="small"
      />
    </Card>
  );
}
