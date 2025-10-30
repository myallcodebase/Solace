import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getAdvocates, type GetAdvocatesParams } from "./api";
import type { Advocate } from "./types";
import type { Paginated } from "../../types/pagination";

export function useAdvocatesQuery(params: GetAdvocatesParams) {
  return useQuery<Paginated<Advocate>>({
    queryKey: ["advocates", params],
    queryFn: () => getAdvocates(params),
    placeholderData: keepPreviousData,
  });
}
