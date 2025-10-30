import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

let db: ReturnType<typeof drizzle>;

if (process.env.DATABASE_URL) {
  const queryClient = postgres(process.env.DATABASE_URL);
  db = drizzle(queryClient);
} else {
  // Fallback type-only stub to satisfy typing when DATABASE_URL is not set.
  // Runtime calls to DB will fail if attempted without a real connection.
  db = {} as unknown as ReturnType<typeof drizzle>;
}

export default db;
