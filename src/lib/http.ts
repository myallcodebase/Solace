export type ApiResponse<T> = {
  data: T;
};

export async function getJson<T>(
  input: RequestInfo,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(input, init);
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(
      `Request failed: ${response.status} ${response.statusText} ${text}`
    );
  }
  return response.json() as Promise<T>;
}

export function withQuery(
  url: string,
  params: Record<string, string | number | boolean | undefined>
) {
  const u = new URL(
    url,
    typeof window !== "undefined" ? window.location.origin : "http://localhost"
  );
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    u.searchParams.set(key, String(value));
  }
  return u.toString();
}
