"use client";

import type { Advocate } from "../types";

type Props = {
  advocates: Advocate[];
};

export function AdvocateTable({ advocates }: Props) {
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">First Name</th>
          <th scope="col">Last Name</th>
          <th scope="col">City</th>
          <th scope="col">Degree</th>
          <th scope="col">Specialties</th>
          <th scope="col">Years of Experience</th>
          <th scope="col">Phone Number</th>
        </tr>
      </thead>
      <tbody>
        {advocates.map((advocate) => {
          const baseKey =
            advocate.id ??
            `${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`;
          return (
            <tr key={baseKey}>
              <td>{advocate.firstName}</td>
              <td>{advocate.lastName}</td>
              <td>{advocate.city}</td>
              <td>{advocate.degree}</td>
              <td>
                {advocate.specialties.map((s) => (
                  <div key={`${baseKey}-${s}`}>{s}</div>
                ))}
              </td>
              <td>{advocate.yearsOfExperience}</td>
              <td>{advocate.phoneNumber}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
