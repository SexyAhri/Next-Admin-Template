"use client";

import { Space, Typography } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

interface PageHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  extra?: ReactNode;
}

export function PageHeader({ title, subtitle, extra }: PageHeaderProps) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: uiConfig.spacing.section,
        flexWrap: "wrap",
        marginBottom: uiConfig.spacing.block,
      }}
    >
      <Space direction="vertical" size={uiConfig.spacing.tight / 2}>
        <Typography.Title level={3} style={{ margin: 0 }}>
          {title}
        </Typography.Title>
        {subtitle ? (
          <Typography.Text type="secondary">{subtitle}</Typography.Text>
        ) : null}
      </Space>
      {extra}
    </div>
  );
}
