import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  age: integer().notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  phone: varchar({ length: 20 }).unique(),
  address: varchar({ length: 255 }).notNull(),
});

// For select type
export type User = typeof usersTable.$inferSelect;
// For updated type
export type NewUser = typeof usersTable.$inferInsert;
