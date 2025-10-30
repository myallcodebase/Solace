import { useQuery } from "@tanstack/react-query";
import { getAdvocates } from "./api";

export function useAdvocatesQuery() {
  return useQuery({ queryKey: ["advocates"], queryFn: getAdvocates });
}
