import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getAdvocates, type GetAdvocatesParams } from "./api";
import type { Advocate } from "./types";
import type { Paginated } from "../../types/pagination";

export function useAdvocatesQuery(params: GetAdvocatesParams) {
  // Include `params` in the key so pagination/search states are cached per input
  return useQuery<Paginated<Advocate>>({
    queryKey: ["advocates", params],
    queryFn: () => getAdvocates(params),
    // Keep previous page's data rendered while the next page loads to avoid UI jumps
    placeholderData: keepPreviousData,
  });
}
