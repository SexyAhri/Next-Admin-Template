"use client";

import { Form, Input, InputNumber, Select, Switch } from "antd";
import type { FormItemProps, InputNumberProps, InputProps, SelectProps, SwitchProps } from "antd";
import type { ComponentProps } from "react";

type SharedItemProps = Omit<FormItemProps, "children">;
type PasswordProps = ComponentProps<typeof Input.Password>;
type TextAreaProps = ComponentProps<typeof Input.TextArea>;

interface InputItemProps extends SharedItemProps {
  inputProps?: InputProps;
}

export function InputItem({ inputProps, ...itemProps }: InputItemProps) {
  return (
    <Form.Item {...itemProps}>
      <Input {...inputProps} />
    </Form.Item>
  );
}

interface PasswordItemProps extends SharedItemProps {
  inputProps?: PasswordProps;
}

export function PasswordItem({ inputProps, ...itemProps }: PasswordItemProps) {
  return (
    <Form.Item {...itemProps}>
      <Input.Password {...inputProps} />
    </Form.Item>
  );
}

interface TextareaItemProps extends SharedItemProps {
  inputProps?: TextAreaProps;
}

export function TextareaItem({ inputProps, ...itemProps }: TextareaItemProps) {
  return (
    <Form.Item {...itemProps}>
      <Input.TextArea rows={4} {...inputProps} />
    </Form.Item>
  );
}

interface NumberItemProps extends SharedItemProps {
  inputProps?: InputNumberProps;
}

export function NumberItem({ inputProps, ...itemProps }: NumberItemProps) {
  return (
    <Form.Item {...itemProps}>
      <InputNumber style={{ width: "100%" }} {...inputProps} />
    </Form.Item>
  );
}

interface SelectItemProps<ValueType = string> extends SharedItemProps {
  selectProps?: SelectProps<ValueType>;
}

export function SelectItem<ValueType = string>({
  selectProps,
  ...itemProps
}: SelectItemProps<ValueType>) {
  return (
    <Form.Item {...itemProps}>
      <Select {...selectProps} />
    </Form.Item>
  );
}

interface SwitchItemProps extends SharedItemProps {
  switchProps?: SwitchProps;
}

export function SwitchItem({ switchProps, ...itemProps }: SwitchItemProps) {
  return (
    <Form.Item valuePropName="checked" {...itemProps}>
      <Switch {...switchProps} />
    </Form.Item>
  );
}
