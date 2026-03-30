"use client";

import { Card, Space, Tag, Typography, theme } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export interface AuditLogItem {
  key: string;
  actor: ReactNode;
  action: ReactNode;
  target?: ReactNode;
  time: ReactNode;
  type?: ReactNode;
}

interface AuditLogCardProps {
  title: ReactNode;
  items: ReadonlyArray<AuditLogItem>;
  extra?: ReactNode;
}

export function AuditLogCard({ title, items, extra }: AuditLogCardProps) {
  const { token } = theme.useToken();

  return (
    <Card
      title={title}
      extra={extra}
      style={{ borderRadius: uiConfig.radius.card }}
    >
      <div style={{ display: "grid", gap: uiConfig.spacing.section }}>
        {items.map((item, index) => (
          <div
            key={item.key}
            style={{
              paddingBottom:
                index === items.length - 1 ? 0 : uiConfig.spacing.section,
              borderBottom:
                index === items.length - 1
                  ? "none"
                  : `1px solid ${token.colorBorderSecondary}`,
              display: "grid",
              gap: uiConfig.spacing.tight / 2,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: uiConfig.spacing.compact,
                flexWrap: "wrap",
              }}
            >
              <Space wrap size={8}>
                <Typography.Text strong>{item.actor}</Typography.Text>
                <Typography.Text>{item.action}</Typography.Text>
                {item.target ? <Typography.Text type="secondary">{item.target}</Typography.Text> : null}
              </Space>
              <Space wrap size={8}>
                {item.type ? <Tag>{item.type}</Tag> : null}
                <Typography.Text type="secondary">{item.time}</Typography.Text>
              </Space>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
