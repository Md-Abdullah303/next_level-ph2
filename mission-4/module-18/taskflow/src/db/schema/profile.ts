import { integer, pgTable } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const profileTable = pgTable("profiles", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id")
    .notNull()
    .unique()
    .references(() => usersTable.id, { onDelete: "cascade" }),
});

// For select type
export type Profile = typeof profileTable.$inferSelect;
// For Update type
export type NewProfile = typeof profileTable.$inferInsert;
