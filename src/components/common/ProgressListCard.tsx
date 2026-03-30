"use client";

import { Card, Progress, Space, Typography } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export interface ProgressListItem {
  key: string;
  label: ReactNode;
  value: number;
  suffix?: ReactNode;
}

interface ProgressListCardProps {
  title: ReactNode;
  items: ReadonlyArray<ProgressListItem>;
  extra?: ReactNode;
}

export function ProgressListCard({
  title,
  items,
  extra,
}: ProgressListCardProps) {
  return (
    <Card
      title={title}
      extra={extra}
      style={{ borderRadius: uiConfig.radius.card }}
    >
      <Space
        direction="vertical"
        size={uiConfig.spacing.section}
        style={{ width: "100%" }}
      >
        {items.map((item) => (
          <div key={item.key}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: uiConfig.spacing.compact,
                marginBottom: uiConfig.spacing.tight,
              }}
            >
              <Typography.Text>{item.label}</Typography.Text>
              <Typography.Text type="secondary">
                {item.value}
                {item.suffix ?? "%"}
              </Typography.Text>
            </div>
            <Progress percent={item.value} showInfo={false} />
          </div>
        ))}
      </Space>
    </Card>
  );
}
