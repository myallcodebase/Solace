import { useQuery } from "@tanstack/react-query";
import { getAdvocates } from "./api";
import type { Advocate } from "./types";

export function useAdvocatesQuery() {
  return useQuery<Advocate[]>({ queryKey: ["advocates"], queryFn: getAdvocates });
}
