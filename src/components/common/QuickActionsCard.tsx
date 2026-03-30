"use client";

import { Button, Card, Space, Tag, Typography, theme } from "antd";
import type { ButtonProps } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export interface QuickActionItem {
  key: string;
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  color?: string;
  actionLabel?: ReactNode;
  onAction?: () => void;
  actionType?: ButtonProps["type"];
  disabled?: boolean;
  tag?: ReactNode;
}

interface QuickActionsCardProps {
  title: ReactNode;
  subtitle?: ReactNode;
  items: ReadonlyArray<QuickActionItem>;
  columns?: number;
  extra?: ReactNode;
}

export function QuickActionsCard({
  title,
  subtitle,
  items,
  columns = 2,
  extra,
}: QuickActionsCardProps) {
  const { token } = theme.useToken();

  return (
    <Card
      title={title}
      extra={extra}
      style={{ borderRadius: uiConfig.radius.card }}
      styles={{
        body: {
          display: "grid",
          gap: uiConfig.spacing.section,
        },
      }}
    >
      {subtitle ? (
        <Typography.Text type="secondary">{subtitle}</Typography.Text>
      ) : null}

      <div
        style={{
          display: "grid",
          gap: uiConfig.spacing.section,
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {items.map((item) => (
          <div
            key={item.key}
            style={{
              padding: uiConfig.spacing.section,
              borderRadius: uiConfig.radius.soft,
              border: `1px solid ${token.colorBorderSecondary}`,
              background: token.colorBgContainer,
              display: "grid",
              gap: uiConfig.spacing.compact,
              minHeight: 156,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: uiConfig.spacing.compact,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: uiConfig.radius.inner,
                  background: `${item.color ?? token.colorPrimary}15`,
                  color: item.color ?? token.colorPrimary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              {item.tag ? <Tag>{item.tag}</Tag> : null}
            </div>

            <Space direction="vertical" size={4} style={{ width: "100%" }}>
              <Typography.Text strong>{item.title}</Typography.Text>
              {item.description ? (
                <Typography.Text type="secondary">
                  {item.description}
                </Typography.Text>
              ) : null}
            </Space>

            {item.actionLabel ? (
              <div style={{ marginTop: "auto" }}>
                <Button
                  type={item.actionType ?? "default"}
                  onClick={item.onAction}
                  disabled={item.disabled}
                >
                  {item.actionLabel}
                </Button>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}
