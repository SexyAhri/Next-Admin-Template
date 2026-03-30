"use client";

import { Button, Drawer, Space } from "antd";
import type { ReactNode } from "react";
import { uiConfig } from "@/config";

export interface FormDrawerProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  onSubmit?: () => void;
  loading?: boolean;
  submitText?: ReactNode;
  cancelText?: ReactNode;
  width?: number | string;
  extra?: ReactNode;
  footer?: ReactNode | null;
  children: ReactNode;
  destroyOnHidden?: boolean;
}

export function FormDrawer({
  open,
  title,
  onClose,
  onSubmit,
  loading = false,
  submitText = "Save",
  cancelText = "Cancel",
  width = uiConfig.layout.drawerWidth,
  extra,
  footer,
  children,
  destroyOnHidden = true,
}: FormDrawerProps) {
  const defaultFooter =
    onSubmit === undefined ? null : (
      <Space>
        <Button onClick={onClose}>{cancelText}</Button>
        <Button type="primary" loading={loading} onClick={onSubmit}>
          {submitText}
        </Button>
      </Space>
    );

  return (
    <Drawer
      open={open}
      title={title}
      width={width}
      extra={extra}
      onClose={onClose}
      destroyOnHidden={destroyOnHidden}
      footer={footer === undefined ? defaultFooter : footer}
      styles={{
        body: {
          paddingTop: uiConfig.spacing.section,
        },
      }}
    >
      {children}
    </Drawer>
  );
}

export function DetailDrawer(
  props: Omit<FormDrawerProps, "onSubmit" | "submitText" | "footer">,
) {
  return <FormDrawer {...props} footer={null} />;
}

export const ViewDrawer = DetailDrawer;
