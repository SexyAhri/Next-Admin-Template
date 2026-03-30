"use client";

import { Card, Space, Tag, Typography } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export interface DetailHeaderMetaItem {
  key: string;
  label: ReactNode;
  value: ReactNode;
}

interface DetailHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  tags?: ReadonlyArray<ReactNode>;
  meta?: ReadonlyArray<DetailHeaderMetaItem>;
  extra?: ReactNode;
}

export function DetailHeader({
  title,
  subtitle,
  tags = [],
  meta = [],
  extra,
}: DetailHeaderProps) {
  return (
    <Card
      style={{ borderRadius: uiConfig.radius.card }}
      styles={{ body: { display: "grid", gap: uiConfig.spacing.section } }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: uiConfig.spacing.section,
          flexWrap: "wrap",
        }}
      >
        <Space direction="vertical" size={4}>
          <Typography.Title level={3} style={{ margin: 0 }}>
            {title}
          </Typography.Title>
          {subtitle ? (
            <Typography.Text type="secondary">{subtitle}</Typography.Text>
          ) : null}
          {tags.length > 0 ? (
            <Space wrap>
              {tags.map((tag, index) => (
                <Tag key={index}>{tag}</Tag>
              ))}
            </Space>
          ) : null}
        </Space>
        {extra}
      </div>

      {meta.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: uiConfig.spacing.compact,
          }}
        >
          {meta.map((item) => (
            <div key={item.key}>
              <Typography.Text type="secondary">{item.label}</Typography.Text>
              <div>
                <Typography.Text strong>{item.value}</Typography.Text>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </Card>
  );
}
