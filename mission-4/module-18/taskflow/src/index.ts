import { eq } from "drizzle-orm";
import { db } from "./db";
import { usersTable } from "./db/schema/users";

const main = async () => {
  // For updated
  const [updated] = await db
    .update(usersTable)
    .set({ age: 21 })
    .where(eq(usersTable.email, "abdullah2@gmail.com"))
    .returning();
  console.log("Updated:", updated);

  // For delete
  await db
    .delete(usersTable)
    .where(eq(usersTable.email, "abdullah2@gmail.com"));

  await db.$client.end();
};

main();
