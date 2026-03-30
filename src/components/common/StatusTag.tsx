"use client";

import { Tag } from "antd";
import type { TagProps } from "antd";
import { uiConfig } from "@/config";

const statusColorMap: Record<string, TagProps["color"]> = uiConfig.tag.status;
const typeColorMap: Record<string, TagProps["color"]> = uiConfig.tag.type;

interface TagValueProps {
  value: string;
  label?: string;
}

export function StatusTag({ value, label }: TagValueProps) {
  return <Tag color={statusColorMap[value] || "default"}>{label || value}</Tag>;
}

export function TypeTag({ value, label }: TagValueProps) {
  return <Tag color={typeColorMap[value] || "default"}>{label || value}</Tag>;
}
