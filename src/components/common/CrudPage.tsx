"use client";

import { Button, Card, Space } from "antd";
import type { ReactNode } from "react";
import type { TableProps } from "antd";
import { uiConfig } from "@/config";
import { DataTable } from "./DataTable";
import { PageHeader } from "./PageHeader";
import { StatePanel, type ViewState } from "./StatePanel";

interface CrudPageProps<T extends object> {
  title: ReactNode;
  subtitle?: ReactNode;
  search?: ReactNode;
  toolbar?: ReactNode;
  tableProps: TableProps<T>;
  extra?: ReactNode;
  createButtonText?: ReactNode;
  onCreate?: () => void;
  formDrawer?: ReactNode;
  state?: ViewState;
  stateTitle?: ReactNode;
  stateDescription?: ReactNode;
  stateAction?: ReactNode;
}

export function CrudPage<T extends object>({
  title,
  subtitle,
  search,
  toolbar,
  tableProps,
  extra,
  createButtonText = "Create",
  onCreate,
  formDrawer,
  state = "ready",
  stateTitle,
  stateDescription,
  stateAction,
}: CrudPageProps<T>) {
  return (
    <div>
      <PageHeader
        title={title}
        subtitle={subtitle}
        extra={
          <Space wrap>
            {extra}
            {onCreate ? (
              <Button type="primary" onClick={onCreate}>
                {createButtonText}
              </Button>
            ) : null}
          </Space>
        }
      />

      {search ? <div style={{ marginBottom: uiConfig.spacing.section }}>{search}</div> : null}

      <Card style={{ borderRadius: uiConfig.radius.card }}>
        {state === "ready" ? (
          <>
            {toolbar ? (
              <div style={{ marginBottom: uiConfig.spacing.section }}>{toolbar}</div>
            ) : null}
            <DataTable {...tableProps} />
          </>
        ) : (
          <StatePanel
            variant={state}
            title={stateTitle}
            description={stateDescription}
            action={stateAction}
          />
        )}
      </Card>

      {formDrawer}
    </div>
  );
}
