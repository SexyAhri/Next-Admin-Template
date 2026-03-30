"use client";

import { Button, Empty, Result, Space, Spin, Typography, theme } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export type ViewState = "ready" | "loading" | "empty" | "error";
export type InactiveViewState = Exclude<ViewState, "ready">;

interface StatePanelProps {
  variant: InactiveViewState;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  compact?: boolean;
  minHeight?: number;
}

const defaultContent: Record<
  InactiveViewState,
  { title: string; description: string }
> = {
  loading: {
    title: "Loading content",
    description: "Please wait while we prepare the latest data.",
  },
  empty: {
    title: "Nothing here yet",
    description: "Once data is available, it will show up in this section.",
  },
  error: {
    title: "Something went wrong",
    description: "Try again, or reconnect this section to a valid data source.",
  },
};

export function StatePanel({
  variant,
  title,
  description,
  action,
  compact = false,
  minHeight,
}: StatePanelProps) {
  const { token } = theme.useToken();
  const content = defaultContent[variant];
  const resolvedTitle = title ?? content.title;
  const resolvedDescription = description ?? content.description;
  const resolvedMinHeight =
    minHeight ??
    (compact ? uiConfig.minHeight.compactState : uiConfig.minHeight.state);

  if (variant === "loading") {
    return (
      <div
        style={{
          minHeight: resolvedMinHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <Space direction="vertical" size={12} align="center">
          <Spin size={compact ? "default" : "large"} />
          <Typography.Text strong>{resolvedTitle}</Typography.Text>
          <Typography.Text type="secondary">{resolvedDescription}</Typography.Text>
          {action}
        </Space>
      </div>
    );
  }

  if (variant === "error") {
    return (
      <div
        style={{
          minHeight: resolvedMinHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Result
          status="error"
          title={resolvedTitle}
          subTitle={resolvedDescription}
          extra={action}
          style={{
            padding: compact ? 0 : undefined,
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: resolvedMinHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: compact ? "none" : `1px dashed ${token.colorBorderSecondary}`,
        borderRadius: token.borderRadiusLG,
        background: compact ? "transparent" : token.colorFillQuaternary,
      }}
    >
      <Space direction="vertical" size={12} align="center">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <Space direction="vertical" size={4}>
              <Typography.Text strong>{resolvedTitle}</Typography.Text>
              <Typography.Text type="secondary">{resolvedDescription}</Typography.Text>
            </Space>
          }
        />
        {action}
      </Space>
    </div>
  );
}

export function LoadingState(props: Omit<StatePanelProps, "variant">) {
  return <StatePanel variant="loading" {...props} />;
}

export function EmptyState(props: Omit<StatePanelProps, "variant">) {
  return <StatePanel variant="empty" {...props} />;
}

export function ErrorState(props: Omit<StatePanelProps, "variant">) {
  return <StatePanel variant="error" {...props} />;
}

interface RetryStateProps {
  onRetry?: () => void;
  title?: ReactNode;
  description?: ReactNode;
}

export function RetryErrorState({
  onRetry,
  title,
  description,
}: RetryStateProps) {
  return (
    <ErrorState
      title={title}
      description={description}
      action={
        onRetry ? (
          <Button type="primary" onClick={onRetry}>
            Retry
          </Button>
        ) : null
      }
    />
  );
}
