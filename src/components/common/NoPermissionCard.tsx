"use client";

import { Button, Card, Result } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

interface NoPermissionCardProps {
  title?: ReactNode;
  description?: ReactNode;
  actionText?: ReactNode;
  onAction?: () => void;
}

export function NoPermissionCard({
  title = "No access to this page",
  description = "Your current role does not have permission to view this section.",
  actionText = "Go back",
  onAction,
}: NoPermissionCardProps) {
  return (
    <Card style={{ borderRadius: uiConfig.radius.card }}>
      <Result
        status="403"
        title={title}
        subTitle={description}
        extra={
          onAction ? (
            <Button type="primary" onClick={onAction}>
              {actionText}
            </Button>
          ) : null
        }
      />
    </Card>
  );
}
