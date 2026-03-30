"use client";

import { Button, Card, Space, Typography, theme } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";
import { ActionButtons, type ActionButtonItem } from "./ActionButtons";

interface SelectionSummaryBarProps {
  selectedCount: number;
  itemLabelSingular?: string;
  itemLabelPlural?: string;
  title?: ReactNode;
  actions?: ReadonlyArray<ActionButtonItem>;
  onClear?: () => void;
  clearText?: ReactNode;
}

export function SelectionSummaryBar({
  selectedCount,
  itemLabelSingular = "record selected",
  itemLabelPlural = "records selected",
  title = "Bulk actions",
  actions = [],
  onClear,
  clearText = "Clear",
}: SelectionSummaryBarProps) {
  const { token } = theme.useToken();

  if (selectedCount === 0) {
    return null;
  }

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
          borderLeft: `4px solid ${token.colorPrimary}`,
          background: token.colorBgContainer,
        },
      }}
    >
      <Space direction="vertical" size={2}>
        <Typography.Text strong>{title}</Typography.Text>
        <Typography.Text type="secondary">
          {selectedCount}{" "}
          {selectedCount === 1 ? itemLabelSingular : itemLabelPlural}
        </Typography.Text>
      </Space>

      <Space wrap>
        <ActionButtons actions={actions} />
        {onClear ? <Button onClick={onClear}>{clearText}</Button> : null}
      </Space>
    </Card>
  );
}
