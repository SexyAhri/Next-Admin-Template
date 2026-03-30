import type {
  CrudDemoMemberFormValues,
  CrudDemoMemberRecord,
  MemberStatus,
  SelectOption,
} from "@/types";

export const crudDemoStatusOptions: Array<SelectOption<MemberStatus>> = [
  { label: "Active", value: "active" },
  { label: "Pending", value: "pending" },
  { label: "Offline", value: "offline" },
];

export const crudDemoRoleOptions: Array<SelectOption> = [
  { label: "Product Owner", value: "Product Owner" },
  { label: "Operations Lead", value: "Operations Lead" },
  { label: "Stakeholder", value: "Stakeholder" },
  { label: "Design Lead", value: "Design Lead" },
  { label: "Frontend Engineer", value: "Frontend Engineer" },
  { label: "Support Manager", value: "Support Manager" },
];

export const crudDemoCreateDefaults: CrudDemoMemberFormValues = {
  name: "",
  email: "",
  role: crudDemoRoleOptions[0]?.value ?? "",
  team: "",
  status: "active",
  enabled: true,
};

export const crudDemoSeedMembers: CrudDemoMemberRecord[] = [
  {
    id: "member_001",
    name: "Avery Morgan",
    email: "avery@example.com",
    role: "Product Owner",
    team: "Platform",
    status: "active",
    lastActive: "2 min ago",
    enabled: true,
  },
  {
    id: "member_002",
    name: "Jordan Lee",
    email: "jordan@example.com",
    role: "Operations Lead",
    team: "Operations",
    status: "pending",
    lastActive: "18 min ago",
    enabled: true,
  },
  {
    id: "member_003",
    name: "Taylor Brooks",
    email: "taylor@example.com",
    role: "Stakeholder",
    team: "Growth",
    status: "offline",
    lastActive: "Yesterday",
    enabled: false,
  },
  {
    id: "member_004",
    name: "Casey Nguyen",
    email: "casey@example.com",
    role: "Design Lead",
    team: "Experience",
    status: "active",
    lastActive: "5 min ago",
    enabled: true,
  },
  {
    id: "member_005",
    name: "Morgan Chen",
    email: "morgan@example.com",
    role: "Frontend Engineer",
    team: "Platform",
    status: "active",
    lastActive: "11 min ago",
    enabled: true,
  },
  {
    id: "member_006",
    name: "Riley Parker",
    email: "riley@example.com",
    role: "Support Manager",
    team: "Customer Success",
    status: "pending",
    lastActive: "1 hour ago",
    enabled: false,
  },
];
