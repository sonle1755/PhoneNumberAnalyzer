import axios from "axios";

let accessToken: string | undefined;
let refreshPromise: Promise<string | undefined> | null = null;
let accessTokenExpiresAt: number | undefined;

const refreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

async function refreshAccessToken(): Promise<string | undefined> {
  const res = await refreshClient.post("/auth/refresh", {
    method: "POST",
    credentials: "include",
  });

  if (res.status === 404 || !res.data) return undefined;
  return res.data.accessToken;
}

export async function getAccessToken(): Promise<string | undefined> {
  if (accessToken && !isAccessTokenExpired()) return accessToken;

  refreshPromise ??= refreshAccessToken()
    .then((token) => {
      accessToken = token;
      return token;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

export function setAccessToken(token?: string, expiresIn?: number): void {
  accessToken = token;
  accessTokenExpiresAt = expiresIn ? Date.now() + expiresIn * 1000 : undefined;
}

export function isAccessTokenExpired(): boolean {
  if (!accessTokenExpiresAt) {
    return true;
  }

  return Date.now() >= accessTokenExpiresAt;
}

export function clearAccessToken(): void {
  accessToken = undefined;
  accessTokenExpiresAt = undefined;
}
