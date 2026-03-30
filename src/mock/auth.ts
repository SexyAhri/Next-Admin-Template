import type { DemoAccount } from "@/types";

export const demoAccounts: DemoAccount[] = [
  {
    username: "admin",
    password: "admin123",
    user: {
      id: "u_admin",
      name: "Avery Morgan",
      email: "avery@example.com",
      role: "admin",
      title: "Product Owner",
      createdAt: "2026-01-10T08:00:00.000Z",
    },
  },
  {
    username: "editor",
    password: "editor123",
    user: {
      id: "u_editor",
      name: "Jordan Lee",
      email: "jordan@example.com",
      role: "editor",
      title: "Operations Lead",
      createdAt: "2026-01-12T08:00:00.000Z",
    },
  },
  {
    username: "viewer",
    password: "viewer123",
    user: {
      id: "u_viewer",
      name: "Taylor Brooks",
      email: "taylor@example.com",
      role: "viewer",
      title: "Stakeholder",
      createdAt: "2026-01-14T08:00:00.000Z",
    },
  },
];
