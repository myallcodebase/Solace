import { getJson, type ApiResponse } from "../../lib/http";
import { urls } from "../../config/urls";
import type { Advocate } from "./types";

export async function getAdvocates(): Promise<Advocate[]> {
  const result = await getJson<ApiResponse<Advocate[]>>(
    urls.api.advocates.list
  );
  return result.data;
}
