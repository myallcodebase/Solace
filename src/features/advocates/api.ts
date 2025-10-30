import { getJson, type ApiResponse } from "../../lib/http";
import type { Advocate } from "./types";

export async function getAdvocates(): Promise<Advocate[]> {
  const result = await getJson<ApiResponse<Advocate[]>>("/api/advocates");
  return result.data;
}
