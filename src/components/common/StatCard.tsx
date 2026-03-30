"use client";

import { Card, Statistic } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

interface StatCardProps {
  title: ReactNode;
  value: number | string;
  prefix?: ReactNode;
  suffix?: ReactNode;
}

export function StatCard({ title, value, prefix, suffix }: StatCardProps) {
  return (
    <Card size="small" style={{ borderRadius: uiConfig.radius.card }}>
      <Statistic title={title} value={value} prefix={prefix} suffix={suffix} />
    </Card>
  );
}
