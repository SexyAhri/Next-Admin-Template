import { apiConfig, isRemoteApiEnabled } from "@/config";
import { defaultTemplateSettings } from "@/store";
import { requestJson } from "./http";
import { wait } from "./utils";
import type { TemplateSettings, ThemeMode } from "@/types";

interface WorkspacePreferencesPayload {
  settings: TemplateSettings;
  themeMode: ThemeMode;
}

interface ServiceDelayOptions {
  delayMs?: number;
}

export function getDefaultWorkspacePreferences() {
  return {
    settings: { ...defaultTemplateSettings },
    themeMode: "light" as ThemeMode,
  };
}

export async function saveWorkspacePreferences(
  payload: WorkspacePreferencesPayload,
  options: ServiceDelayOptions = {},
) {
  if (isRemoteApiEnabled()) {
    await requestJson(apiConfig.endpoints.preferences, {
      method: "PUT",
      body: JSON.stringify(payload),
    });

    return payload;
  }

  await wait(options.delayMs ?? 250);
  return payload;
}

export async function resetWorkspacePreferences(
  options: ServiceDelayOptions = {},
) {
  await wait(options.delayMs ?? 150);
  return getDefaultWorkspacePreferences();
}
