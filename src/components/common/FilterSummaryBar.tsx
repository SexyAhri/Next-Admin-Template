"use client";

import { Button, Card, Space, Tag, Typography, theme } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export interface FilterSummaryItem {
  key: string;
  label: ReactNode;
  value: ReactNode;
  onRemove?: () => void;
}

interface FilterSummaryBarProps {
  title?: ReactNode;
  items: ReadonlyArray<FilterSummaryItem>;
  onClearAll?: () => void;
  clearText?: ReactNode;
}

export function FilterSummaryBar({
  title = "Active filters",
  items,
  onClearAll,
  clearText = "Clear all",
}: FilterSummaryBarProps) {
  if (items.length === 0) {
    return null;
  }

  const { token } = theme.useToken();

  return (
    <Card
      size="small"
      style={{ borderRadius: uiConfig.radius.card }}
      styles={{
        body: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: uiConfig.spacing.section,
          flexWrap: "wrap",
          background: token.colorFillQuaternary,
        },
      }}
    >
      <Space wrap>
        <Typography.Text type="secondary">{title}</Typography.Text>
        {items.map((item) => (
          <Tag
            key={item.key}
            closable={Boolean(item.onRemove)}
            onClose={(event) => {
              event.preventDefault();
              item.onRemove?.();
            }}
          >
            {item.label}: {item.value}
          </Tag>
        ))}
      </Space>

      {onClearAll ? <Button onClick={onClearAll}>{clearText}</Button> : null}
    </Card>
  );
}
