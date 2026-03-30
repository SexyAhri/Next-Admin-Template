export type UserRole = "admin" | "editor" | "viewer";
export type ThemeMode = "light" | "dark";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  title: string;
  avatar?: string;
  createdAt: string;
}

export interface DemoAccount {
  username: string;
  password: string;
  user: User;
}

export type MemberStatus = "active" | "pending" | "offline";

export interface SelectOption<ValueType extends string = string> {
  label: string;
  value: ValueType;
}

export interface CrudDemoSearchValues {
  keyword?: string;
  status?: MemberStatus;
}

export interface CrudDemoMemberFormValues {
  name: string;
  email: string;
  role: string;
  team: string;
  status: MemberStatus;
  enabled: boolean;
}

export interface CrudDemoMemberRecord extends CrudDemoMemberFormValues {
  id: string;
  lastActive: string;
}

export interface TemplateSettings {
  language: "zh-CN" | "en-US";
  contentDensity: "comfortable" | "compact";
  showBreadcrumb: boolean;
  showFooter: boolean;
  animationsEnabled: boolean;
}

export interface ProfileFormValues {
  name: string;
  email: string;
  title: string;
}

export interface PasswordFormValues {
  currentPassword: string;
  newPassword: string;
}
