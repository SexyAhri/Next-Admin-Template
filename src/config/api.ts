export type ApiMode = "mock" | "remote";

function normalizePath(value: string | undefined, fallbackPath: string) {
  const trimmedValue = value?.trim();
  if (!trimmedValue) {
    return fallbackPath;
  }

  return trimmedValue.startsWith("/") ? trimmedValue : `/${trimmedValue}`;
}

function normalizeBaseUrl(value: string | undefined) {
  return value?.trim().replace(/\/$/, "") ?? "";
}

const resolvedMode: ApiMode =
  process.env.NEXT_PUBLIC_TEMPLATE_API_MODE === "remote" ? "remote" : "mock";

export const apiConfig = {
  mode: resolvedMode,
  baseUrl: normalizeBaseUrl(process.env.NEXT_PUBLIC_TEMPLATE_API_BASE_URL),
  endpoints: {
    authLogin: normalizePath(
      process.env.NEXT_PUBLIC_TEMPLATE_API_AUTH_LOGIN_PATH,
      "/auth/login",
    ),
    members: normalizePath(
      process.env.NEXT_PUBLIC_TEMPLATE_API_MEMBERS_PATH,
      "/members",
    ),
    profile: normalizePath(
      process.env.NEXT_PUBLIC_TEMPLATE_API_PROFILE_PATH,
      "/profile",
    ),
    password: normalizePath(
      process.env.NEXT_PUBLIC_TEMPLATE_API_PASSWORD_PATH,
      "/profile/password",
    ),
    avatar: normalizePath(
      process.env.NEXT_PUBLIC_TEMPLATE_API_AVATAR_PATH,
      "/profile/avatar",
    ),
    preferences: normalizePath(
      process.env.NEXT_PUBLIC_TEMPLATE_API_PREFERENCES_PATH,
      "/preferences",
    ),
  },
} as const;

export function isRemoteApiEnabled() {
  return apiConfig.mode === "remote" && Boolean(apiConfig.baseUrl);
}
