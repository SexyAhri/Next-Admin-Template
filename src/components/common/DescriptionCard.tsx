"use client";

import { Card, Descriptions } from "antd";
import type { DescriptionsProps } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

interface DescriptionCardProps {
  title: ReactNode;
  extra?: ReactNode;
  items: DescriptionsProps["items"];
  column?: number;
}

export function DescriptionCard({
  title,
  extra,
  items,
  column = 2,
}: DescriptionCardProps) {
  return (
    <Card title={title} extra={extra} style={{ borderRadius: uiConfig.radius.card }}>
      <Descriptions column={column} items={items} />
    </Card>
  );
}
