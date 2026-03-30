"use client";

import { Avatar, Card, Space, Typography, theme } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export interface CommentTimelineItem {
  key: string;
  author: ReactNode;
  role?: ReactNode;
  content: ReactNode;
  time: ReactNode;
  accent?: string;
}

interface CommentTimelineProps {
  title: ReactNode;
  items: ReadonlyArray<CommentTimelineItem>;
  extra?: ReactNode;
}

export function CommentTimeline({
  title,
  items,
  extra,
}: CommentTimelineProps) {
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
              display: "flex",
              gap: uiConfig.spacing.compact,
              paddingBottom:
                index === items.length - 1 ? 0 : uiConfig.spacing.section,
              borderBottom:
                index === items.length - 1
                  ? "none"
                  : `1px solid ${token.colorBorderSecondary}`,
            }}
          >
            <Avatar style={{ backgroundColor: item.accent ?? token.colorPrimary }}>
              {String(item.author).charAt(0).toUpperCase()}
            </Avatar>
            <div style={{ flex: 1 }}>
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
                  <Typography.Text strong>{item.author}</Typography.Text>
                  {item.role ? (
                    <Typography.Text type="secondary">{item.role}</Typography.Text>
                  ) : null}
                </Space>
                <Typography.Text type="secondary">{item.time}</Typography.Text>
              </div>
              <Typography.Paragraph
                style={{
                  marginTop: uiConfig.spacing.tight / 2,
                  marginBottom: 0,
                  color: token.colorTextSecondary,
                }}
              >
                {item.content}
              </Typography.Paragraph>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
