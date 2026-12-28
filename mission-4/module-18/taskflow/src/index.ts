import { eq } from "drizzle-orm";
import { db } from "./db";
import { usersTable } from "./db/schema/users";

const main = async () => {
  const users = await db.select().from(usersTable);
  console.log("ALL:", users);

  const [john] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, "abdullah2@gmail.com"));
  console.log("John", john);

  if (!john) {
    console.log("Not found");
  } else {
    console.log(john.name);
  }

  await db.$client.end();
};

main();
