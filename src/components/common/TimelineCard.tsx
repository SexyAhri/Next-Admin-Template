"use client";

import { Card, Space, Tag, Timeline, Typography } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export interface TimelineCardItem {
  key: string;
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  tag?: ReactNode;
  color?: string;
}

interface TimelineCardProps {
  title: ReactNode;
  items: ReadonlyArray<TimelineCardItem>;
  extra?: ReactNode;
}

export function TimelineCard({ title, items, extra }: TimelineCardProps) {
  return (
    <Card
      title={title}
      extra={extra}
      style={{ borderRadius: uiConfig.radius.card }}
    >
      <Timeline
        items={items.map((item) => ({
          color: item.color,
          children: (
            <div
              style={{
                display: "grid",
                gap: uiConfig.spacing.tight / 2,
                paddingBottom: uiConfig.spacing.compact,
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
                <Typography.Text strong>{item.title}</Typography.Text>
                <Space size={8} wrap>
                  {item.time ? (
                    <Typography.Text type="secondary">{item.time}</Typography.Text>
                  ) : null}
                  {item.tag ? <Tag>{item.tag}</Tag> : null}
                </Space>
              </div>
              {item.description ? (
                <Typography.Text type="secondary">
                  {item.description}
                </Typography.Text>
              ) : null}
            </div>
          ),
        }))}
      />
    </Card>
  );
}
