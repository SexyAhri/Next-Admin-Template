import { apiConfig, isRemoteApiEnabled } from "@/config";
import { demoAccounts } from "@/mock";
import { requestJson } from "./http";
import { wait } from "./utils";
import type { User } from "@/types";

interface SignInOptions {
  delayMs?: number;
}

type RemoteAuthResponse = User | { user: User };

function cloneAccountUser(username: string) {
  const account = demoAccounts.find((item) => item.username === username);
  return account ? { ...account.user } : null;
}

function resolveAuthPayload(payload: RemoteAuthResponse) {
  return "user" in payload ? payload.user : payload;
}

export function listDemoAccounts() {
  return demoAccounts.map((account) => ({
    ...account,
    user: { ...account.user },
  }));
}

export async function authenticateDemoUser(
  username: string,
  password: string,
  options: SignInOptions = {},
) {
  await wait(options.delayMs ?? 300);

  const matchedAccount = demoAccounts.find(
    (account) =>
      account.username === username.trim() && account.password === password,
  );

  return matchedAccount ? cloneAccountUser(matchedAccount.username) : null;
}

export async function authenticateUser(
  username: string,
  password: string,
  options: SignInOptions = {},
) {
  if (isRemoteApiEnabled()) {
    const response = await requestJson<RemoteAuthResponse>(apiConfig.endpoints.authLogin, {
      method: "POST",
      body: JSON.stringify({
        username: username.trim(),
        password,
      }),
    });

    return resolveAuthPayload(response);
  }

  return authenticateDemoUser(username, password, options);
}
