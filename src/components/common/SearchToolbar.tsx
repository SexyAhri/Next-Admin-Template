"use client";

import { Button, Card, Form, Space } from "antd";
import type { FormInstance } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

interface SearchToolbarProps {
  form?: FormInstance;
  onSearch?: () => void;
  onReset?: () => void;
  loading?: boolean;
  children?: ReactNode;
  extra?: ReactNode;
  searchText?: ReactNode;
  resetText?: ReactNode;
}

export function SearchToolbar({
  form,
  onSearch,
  onReset,
  loading = false,
  children,
  extra,
  searchText = "Search",
  resetText = "Reset",
}: SearchToolbarProps) {
  return (
    <Card size="small" style={{ borderRadius: uiConfig.radius.card }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: uiConfig.spacing.section,
          flexWrap: "wrap",
        }}
      >
        <Form
          form={form}
          layout="inline"
          onFinish={onSearch}
          style={{
            display: "flex",
            gap: uiConfig.spacing.compact,
            flexWrap: "wrap",
            flex: 1,
          }}
        >
          {children}
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              {searchText}
            </Button>
            <Button
              onClick={() => {
                form?.resetFields();
                onReset?.();
              }}
            >
              {resetText}
            </Button>
          </Space>
        </Form>
        {extra}
      </div>
    </Card>
  );
}
