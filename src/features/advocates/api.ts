import { getJson, type ApiResponse, withQuery } from "../../lib/http";
import { urls } from "../../config/urls";
import type { Advocate } from "./types";
import type { Paginated } from "../../types/pagination";

export type GetAdvocatesParams = {
  q?: string;
  page?: number;
  pageSize?: number;
};

export async function getAdvocates(
  params: GetAdvocatesParams = {}
): Promise<Paginated<Advocate>> {
  const url = withQuery(urls.api.advocates.list, {
    q: params.q,
    page: params.page ?? 1,
    pageSize: params.pageSize ?? 10,
  });
  const result = await getJson<Paginated<any>>(url);
  return {
    data: (result.data || []).map((a: any) => ({
      ...a,
      phoneNumber: String(a?.phoneNumber ?? ""),
    })),
    total: result.total ?? 0,
    page: result.page ?? params.page ?? 1,
    pageSize: result.pageSize ?? params.pageSize ?? 10,
  };
}
