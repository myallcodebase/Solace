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
