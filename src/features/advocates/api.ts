import { getJson, type ApiResponse } from "../../lib/http";
import { urls } from "../../config/urls";
import type { Advocate } from "./types";

export async function getAdvocates(): Promise<Advocate[]> {
  const result = await getJson<ApiResponse<any[]>>(
    urls.api.advocates.list
  );
  const normalized: Advocate[] = (result.data || []).map((a: any) => ({
    ...a,
    phoneNumber: String(a?.phoneNumber ?? ""),
  }));
  return normalized;
}
