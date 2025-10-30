import { env } from "./env";

export function apiUrl(path: string): string {
  const base = env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");
  if (!base) return path;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

export const urls = {
  api: {
    advocates: {
      list: apiUrl("/api/advocates"),
    },
  },
};
