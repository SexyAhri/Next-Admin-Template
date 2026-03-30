"use client";

import { Table, theme } from "antd";
import type { ReactNode } from "react";
import type { TableProps } from "antd";
import { EmptyState, StatePanel, type ViewState } from "./StatePanel";

interface DataTableProps<T extends object> extends TableProps<T> {
  state?: ViewState;
  stateTitle?: ReactNode;
  stateDescription?: ReactNode;
  stateAction?: ReactNode;
}

export function DataTable<T extends object>({
  state = "ready",
  stateTitle,
  stateDescription,
  stateAction,
  locale,
  ...props
}: DataTableProps<T>) {
  const { token } = theme.useToken();

  if (state !== "ready") {
    return (
      <StatePanel
        variant={state}
        title={stateTitle}
        description={stateDescription}
        action={stateAction}
      />
    );
  }

  return (
    <Table<T>
      rowKey="id"
      scroll={{ x: "max-content" }}
      pagination={{
        showSizeChanger: true,
        pageSizeOptions: ["10", "20", "50", "100"],
        ...props.pagination,
      }}
      locale={{
        emptyText: <EmptyState compact />,
        ...locale,
      }}
      {...props}
      style={{
        borderRadius: token.borderRadiusLG,
        ...props.style,
      }}
    />
  );
}
