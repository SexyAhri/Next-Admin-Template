"use client";

import { Button, Card, Empty, Space, Typography, theme } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

interface EmptySearchResultCardProps {
  title?: ReactNode;
  description?: ReactNode;
  actionText?: ReactNode;
  onAction?: () => void;
  extra?: ReactNode;
}

export function EmptySearchResultCard({
  title = "No matching results",
  description = "Try adjusting the current filters or clear them to see more records.",
  actionText = "Clear filters",
  onAction,
  extra,
}: EmptySearchResultCardProps) {
  const { token } = theme.useToken();

  return (
    <Card
      size="small"
      style={{ borderRadius: uiConfig.radius.card }}
      styles={{
        body: {
          minHeight: uiConfig.minHeight.compactState,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          background: token.colorFillQuaternary,
        },
      }}
    >
      <Space direction="vertical" size={uiConfig.spacing.compact} align="center">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <Space direction="vertical" size={4}>
              <Typography.Text strong>{title}</Typography.Text>
              <Typography.Text type="secondary">{description}</Typography.Text>
            </Space>
          }
        />
        {extra}
        {onAction ? <Button onClick={onAction}>{actionText}</Button> : null}
      </Space>
    </Card>
  );
}
