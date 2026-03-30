"use client";

import { Typography } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

interface SectionTitleProps {
  title: ReactNode;
  subtitle?: ReactNode;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div style={{ marginBottom: uiConfig.spacing.section }}>
      <Typography.Title level={4} style={{ marginBottom: uiConfig.spacing.tight / 2 }}>
        {title}
      </Typography.Title>
      {subtitle ? <Typography.Text type="secondary">{subtitle}</Typography.Text> : null}
    </div>
  );
}
