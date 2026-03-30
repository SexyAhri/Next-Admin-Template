import { apiConfig, isRemoteApiEnabled } from "@/config";
import {
  crudDemoCreateDefaults,
  crudDemoRoleOptions,
  crudDemoSeedMembers,
  crudDemoStatusOptions,
} from "@/mock";
import type {
  CrudDemoMemberFormValues,
  CrudDemoMemberRecord,
  CrudDemoSearchValues,
  MemberStatus,
} from "@/types";
import { requestJson } from "./http";
import { wait } from "./utils";

interface CrudServiceOptions {
  delayMs?: number;
}

type RemoteMembersResponse =
  | CrudDemoMemberRecord[]
  | { items: CrudDemoMemberRecord[] }
  | { data: CrudDemoMemberRecord[] };

type RemoteMemberResponse =
  | CrudDemoMemberRecord
  | { item: CrudDemoMemberRecord }
  | { data: CrudDemoMemberRecord };

function cloneMember(record: CrudDemoMemberRecord): CrudDemoMemberRecord {
  return { ...record };
}

function resolveMembersPayload(payload: RemoteMembersResponse) {
  if (Array.isArray(payload)) {
    return payload.map(cloneMember);
  }

  if ("items" in payload) {
    return payload.items.map(cloneMember);
  }

  return payload.data.map(cloneMember);
}

function resolveMemberPayload(payload: RemoteMemberResponse) {
  if ("item" in payload) {
    return cloneMember(payload.item);
  }

  if ("data" in payload) {
    return cloneMember(payload.data);
  }

  return cloneMember(payload);
}

function buildMembersUrl(filters?: CrudDemoSearchValues) {
  const searchParams = new URLSearchParams();

  if (filters?.keyword) {
    searchParams.set("keyword", filters.keyword);
  }

  if (filters?.status) {
    searchParams.set("status", filters.status);
  }

  const query = searchParams.toString();
  return `${apiConfig.endpoints.members}${query ? `?${query}` : ""}`;
}

function getNextMemberId(records: CrudDemoMemberRecord[]) {
  const highestId = records.reduce((maxValue, record) => {
    const numericPart = Number(record.id.replace("member_", ""));
    return Number.isFinite(numericPart) ? Math.max(maxValue, numericPart) : maxValue;
  }, 0);

  return `member_${String(highestId + 1).padStart(3, "0")}`;
}

export function listCrudDemoMembers() {
  return crudDemoSeedMembers.map(cloneMember);
}

export function getCrudDemoStatusOptions() {
  return [...crudDemoStatusOptions];
}

export function getCrudDemoRoleOptions() {
  return [...crudDemoRoleOptions];
}

export function getCrudDemoCreateDefaults() {
  return { ...crudDemoCreateDefaults };
}

export function getCrudDemoStatusLabel(value: MemberStatus) {
  return crudDemoStatusOptions.find((option) => option.value === value)?.label ?? value;
}

export function toCrudDemoFormValues(
  record: CrudDemoMemberRecord,
): CrudDemoMemberFormValues {
  return {
    name: record.name,
    email: record.email,
    role: record.role,
    team: record.team,
    status: record.status,
    enabled: record.enabled,
  };
}

export function filterCrudDemoMembers(
  records: CrudDemoMemberRecord[],
  filters: CrudDemoSearchValues,
) {
  return records.filter((record) => {
    const keyword = filters.keyword?.trim().toLowerCase();
    const matchesKeyword =
      !keyword ||
      record.name.toLowerCase().includes(keyword) ||
      record.email.toLowerCase().includes(keyword);
    const matchesStatus = !filters.status || record.status === filters.status;

    return matchesKeyword && matchesStatus;
  });
}

export function createCrudDemoMember(
  records: CrudDemoMemberRecord[],
  values: CrudDemoMemberFormValues,
  lastActiveLabel = "Just now",
) {
  return [
    {
      id: getNextMemberId(records),
      ...values,
      lastActive: lastActiveLabel,
    },
    ...records.map(cloneMember),
  ];
}

export function updateCrudDemoMember(
  records: CrudDemoMemberRecord[],
  recordId: string,
  values: CrudDemoMemberFormValues,
  lastActiveLabel = "Just updated",
) {
  return records.map((record) =>
    record.id === recordId
      ? {
          ...record,
          ...values,
          lastActive: lastActiveLabel,
        }
      : cloneMember(record),
  );
}

export function removeCrudDemoMember(
  records: CrudDemoMemberRecord[],
  recordId: string,
) {
  return records.filter((record) => record.id !== recordId).map(cloneMember);
}

export async function simulateCrudDemoRefresh(delayMs = 500) {
  await wait(delayMs);
}

export async function fetchCrudDemoMembers(
  filters: CrudDemoSearchValues = {},
  options: CrudServiceOptions = {},
) {
  if (isRemoteApiEnabled()) {
    const response = await requestJson<RemoteMembersResponse>(buildMembersUrl(filters));
    return resolveMembersPayload(response);
  }

  await wait(options.delayMs ?? 300);
  return filterCrudDemoMembers(listCrudDemoMembers(), filters);
}

export async function createCrudDemoMemberRecord(
  records: CrudDemoMemberRecord[],
  values: CrudDemoMemberFormValues,
  lastActiveLabel = "Just now",
  options: CrudServiceOptions = {},
) {
  if (isRemoteApiEnabled()) {
    const response = await requestJson<RemoteMemberResponse>(apiConfig.endpoints.members, {
      method: "POST",
      body: JSON.stringify(values),
    });

    return resolveMemberPayload(response);
  }

  await wait(options.delayMs ?? 300);
  return createCrudDemoMember(records, values, lastActiveLabel)[0];
}

export async function updateCrudDemoMemberRecord(
  records: CrudDemoMemberRecord[],
  recordId: string,
  values: CrudDemoMemberFormValues,
  lastActiveLabel = "Just updated",
  options: CrudServiceOptions = {},
) {
  if (isRemoteApiEnabled()) {
    const response = await requestJson<RemoteMemberResponse>(
      `${apiConfig.endpoints.members}/${recordId}`,
      {
        method: "PATCH",
        body: JSON.stringify(values),
      },
    );

    return resolveMemberPayload(response);
  }

  await wait(options.delayMs ?? 300);
  return updateCrudDemoMember(records, recordId, values, lastActiveLabel).find(
    (record) => record.id === recordId,
  );
}

export async function deleteCrudDemoMemberRecord(
  recordId: string,
  options: CrudServiceOptions = {},
) {
  if (isRemoteApiEnabled()) {
    await requestJson(`${apiConfig.endpoints.members}/${recordId}`, {
      method: "DELETE",
    });
    return;
  }

  await wait(options.delayMs ?? 200);
}
