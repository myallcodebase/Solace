"use client";

import { useEffect, useMemo, useState } from "react";
import { getAdvocates } from "../features/advocates/api";
import type { Advocate } from "../features/advocates/types";
import { AdvocateTable } from "../features/advocates/components/AdvocateTable";
import { AdvocateSearch } from "../features/advocates/components/AdvocateSearch";

function filterAdvocates(list: Advocate[], term: string): Advocate[] {
  const q = term.trim().toLowerCase();
  if (!q) return list;
  return list.filter((a) => {
    const candidates: string[] = [
      a.firstName,
      a.lastName,
      a.city,
      a.degree,
      String(a.yearsOfExperience),
      String(a.phoneNumber),
      ...a.specialties,
    ];
    return candidates.some((c) => c.toLowerCase().includes(q));
  });
}

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getAdvocates()
      .then(setAdvocates)
      .catch((err) => {
        console.error("Failed to load advocates", err);
      });
  }, []);

  const filtered = useMemo(
    () => filterAdvocates(advocates, searchTerm),
    [advocates, searchTerm]
  );

  return (
    <main style={{ margin: "24px" }}>
      <h1>Solace Advocates</h1>
      <br />
      <br />
      <AdvocateSearch
        value={searchTerm}
        onChange={setSearchTerm}
        onReset={() => setSearchTerm("")}
      />
      <br />
      <br />
      <AdvocateTable advocates={filtered} />
    </main>
  );
}
