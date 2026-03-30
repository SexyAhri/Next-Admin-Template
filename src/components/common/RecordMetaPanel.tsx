"use client";

import { Card, Space, Tag, Typography, theme } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export interface RecordMetaItem {
  key: string;
  label: ReactNode;
  value: ReactNode;
}

interface RecordMetaPanelProps {
  title: ReactNode;
  items: ReadonlyArray<RecordMetaItem>;
  tags?: ReadonlyArray<ReactNode>;
  extra?: ReactNode;
}

export function RecordMetaPanel({
  title,
  items,
  tags = [],
  extra,
}: RecordMetaPanelProps) {
  const { token } = theme.useToken();

  return (
    <Card
      title={title}
      extra={extra}
      style={{ borderRadius: uiConfig.radius.card }}
      styles={{ body: { display: "grid", gap: uiConfig.spacing.section } }}
    >
      {tags.length > 0 ? (
        <Space wrap>
          {tags.map((tag, index) => (
            <Tag key={index}>{tag}</Tag>
          ))}
        </Space>
      ) : null}

      <div style={{ display: "grid", gap: uiConfig.spacing.compact }}>
        {items.map((item) => (
          <div
            key={item.key}
            style={{
              padding: `${uiConfig.spacing.tight}px ${uiConfig.spacing.compact}px`,
              borderRadius: uiConfig.radius.inner,
              background: token.colorFillQuaternary,
            }}
          >
            <Typography.Text type="secondary">{item.label}</Typography.Text>
            <div>
              <Typography.Text strong>{item.value}</Typography.Text>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
