import { apiConfig, isRemoteApiEnabled } from "@/config";
import { listDemoAccounts } from "./auth";
import { requestJson } from "./http";
import { wait } from "./utils";
import type { PasswordFormValues, ProfileFormValues, User } from "@/types";

interface ServiceDelayOptions {
  delayMs?: number;
}

type RemoteProfileResponse = User | Partial<User> | { user: User | Partial<User> };
type RemoteAvatarResponse =
  | string
  | { avatar: string }
  | { avatarUrl: string }
  | { user: Pick<User, "avatar"> };

function resolveProfilePayload(payload: RemoteProfileResponse) {
  if ("user" in payload) {
    return payload.user;
  }

  return payload;
}

function resolveAvatarPayload(payload: RemoteAvatarResponse) {
  if (typeof payload === "string") {
    return payload;
  }

  if ("avatar" in payload) {
    return payload.avatar;
  }

  if ("avatarUrl" in payload) {
    return payload.avatarUrl;
  }

  return payload.user.avatar;
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => resolve((event.target?.result as string) ?? "");
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

export function getFallbackProfileUser(): User {
  return listDemoAccounts()[0]?.user ?? {
    id: "u_admin",
    name: "Avery Morgan",
    email: "avery@example.com",
    role: "admin",
    title: "Product Owner",
    createdAt: "2026-01-10T08:00:00.000Z",
  };
}

export function formatProfileCreatedDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

export function isSupportedAvatarFile(file: Pick<File, "type">) {
  return file.type.startsWith("image/");
}

export async function saveProfileDetails(
  values: ProfileFormValues,
  options: ServiceDelayOptions = {},
) {
  if (isRemoteApiEnabled()) {
    const response = await requestJson<RemoteProfileResponse>(apiConfig.endpoints.profile, {
      method: "PATCH",
      body: JSON.stringify(values),
    });

    return resolveProfilePayload(response);
  }

  await wait(options.delayMs ?? 350);
  return values;
}

export async function updateProfilePassword(
  values: PasswordFormValues,
  options: ServiceDelayOptions = {},
) {
  if (isRemoteApiEnabled()) {
    await requestJson(apiConfig.endpoints.password, {
      method: "POST",
      body: JSON.stringify(values),
    });

    return { mocked: false as const };
  }

  await wait(options.delayMs ?? 350);

  if (!values.currentPassword || !values.newPassword) {
    throw new Error("Password fields are required.");
  }

  return { mocked: true as const };
}

export async function uploadProfileAvatar(
  file: File,
  options: ServiceDelayOptions = {},
) {
  if (!isSupportedAvatarFile(file)) {
    throw new Error("Only image files are supported.");
  }

  if (isRemoteApiEnabled()) {
    const formData = new FormData();
    formData.set("file", file);

    const response = await requestJson<RemoteAvatarResponse>(apiConfig.endpoints.avatar, {
      method: "POST",
      body: formData,
    });

    return resolveAvatarPayload(response);
  }

  await wait(options.delayMs ?? 150);
  return readFileAsDataUrl(file);
}
