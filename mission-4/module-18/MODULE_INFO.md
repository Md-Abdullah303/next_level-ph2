# 18-1: Module Introduction – Welcome to Mission 4

Full mission 4 ki ki kora no hobe ta bole hoise.

# 18-2: From Raw SQL to ORM – Why Drizzle?

## 🚨 Problems with Raw SQL (in TypeScript)

1. **SQL is just a string**
   - TypeScript cannot check SQL syntax inside strings, so you get **no errors or autocomplete** in your code editor.
2. **`result.rows` is `any`**
   - Query results have no type safety, which easily leads to runtime bugs.
3. **`CREATE TABLE IF NOT EXISTS` never evolves**
   - It creates a table once, but it **won't update** the schema when you add, rename, or modify columns later (no proper migrations).
4. **Positional parameters are fragile**
   - Using `$1, $2, $3...` is error-prone—if you change the order of values, your query breaks or saves wrong data silently.

---

## 📊 Comparison: 3 Ways to Work with Databases

| Tool Type         | Description                                                 | Type Safety     | Pros                                         | Cons                                               |
| :---------------- | :---------------------------------------------------------- | :-------------- | :------------------------------------------- | :------------------------------------------------- |
| **Raw SQL**       | Writing plain SQL strings                                   | ❌ None (`any`) | Full control, zero abstraction               | Error-prone, no autocomplete, hard to maintain     |
| **Query Builder** | Building queries using JS/TS functions (e.g., Knex)         | ⚠️ Partial      | Cleaner than raw strings, flexible           | Still needs manual types & extra setup for schemas |
| **ORM**           | Mapping DB tables to TS objects (e.g., **Drizzle**, Prisma) | ✅ Full         | Type-safe, autocomplete, built-in migrations | Slight learning curve                              |

---

## 💡 Why Drizzle?

- **SQL-like syntax** (if you know SQL, you already know Drizzle).
- **End-to-end TypeScript safety** (catches mistakes in the editor before running code).
- **Built-in migrations** to safely evolve your database schema over time.
- **Lightweight & fast** with zero magic overhead.

# 18-3 to 18-5: Meet the Starter Pack & Bun (package.json, scripts, dependencies) Part 1

Bun

> An all-in-one toolkit for JavaScript and Typescript. In this course the server still runs on Node + tsx, exactly like Mission 2.

npm to Bun: same work, shorter names
|Task|npm(mission 2)|Bun(from now)|
|:--:|:--:|:--:|
|Install everything| npm install| bun install|
|Add a package|npm install express|bun add express|
|Add a dev package|npm install -D typescript|bun add -d typescript|
|Run a script|npm run dev|bun run dev|
|Run a CLI once|npx drizzle-kit|bunx drizzle-kit|
|Lockfile|package-lock.json|bun.lock|

tsconfig.json: three strict switches

- strict
- noUncheckedIndexedAccess
- exactOptionalPropertyTypes

[taskflow te je amder `module: nodenext` rakha hoise tar karon holo amra age bundeller use kortam jar karone kono file theke kisu import korle .js/.ts lagaiya rakhto ja deployment a somossa kore ta aranor jonno and etc somossa theke bachar jonno amara nodenext aibar use korbo]

### এই ৩ টা পার্ট এ taskflow যা যা করসি

- src/config/env.ts file এ only port ke export korsi
- src/app.ts file -> app.ts ar code lekhsi
- src/server.ts file -> bootstrap func make kore amader server run kortasi

> Yes, অনার ৩ টা পার্ট লাগসে new project install করিয়ে Bun install করাতে। 🫪

# 18-5 to 18-6: Biome – Format and Lint in One Tool (Part 1 to Part 2 )

## 🎨 Formatter vs 🔍 Linter

| Feature            | Formatter                                     | Linter                                        |
| :----------------- | :-------------------------------------------- | :-------------------------------------------- |
| **Main Question**  | How does the code **look**?                   | Is anything **wrong** in the code?            |
| **What it checks** | Spaces, tabs, quotes, semicolons, line breaks | Unused variables, `any` types, potential bugs |
| **Analogy**        | Neat handwriting in an exam copy ✍️           | The teacher's red pen marking mistakes 🖊️     |

---

## ⚡ Why Biome?

Previously, we needed **two separate tools** (e.g., **Prettier** for formatting + **ESLint** for linting).  
**Biome** combines both into **one single, super-fast tool**.

---

## 🛠️ Setup & Configuration

1. **Install Biome (exact dev dependency):**
   ```bash
   bun add -D -E @biomejs/biome
   ```
2. **Now We DO Biome Init**
   ```bash
   bunx biome init
   ```
   now we have a biome.json
3. Then we right some scripts for biome

```json
"check": "biome check",
"check:write": "biome check --write",
"lint": "biome lint",
"format": "biome format --write"

```

কোণও ফাইল এ সমস্যা আসে কিনা টা check করার জন্য: `"check": "biome check"`

সমস্যা ফাইল গুলো যা safe ভাবে থিক করা যাবে তার জন্যঃ `"check:write": "biome check --write"`

biome lint and format এর কাজ এক্সাথেই করতে পারে কিন্তু যদি আমাদের আলাদা আলাদা ভাবে করতে প্রয়োজন হয় তাইলে আমার next tow command ues করব।

কোণও নির্দিষ্ট লাইন থেকে lint তা বাদ দেওয়ার জন্য `// biome-ignore lint: --something--` use করা হয়।

# 18-7 to 18-2: Async Refresher – Callbacks, Promises & async/await Part 1-2

What is Async?

> আমার ভাসায় যদি বলি যখন কোণও ফাইল run হয়, তখন সেখানে আনেক কাজ থাকে জার মাজে কিছু ততখানিক হইয়া যায় আর কিছু করতে সময় লাগে। তো আমাদের js এ line by line code execute হয় জার জন্য এটি একটা সমস্যা create kore। যা থিক করার জন্য Async এসে থাকে আখানে যা এখন হওয়ার তা এখন এ হয়ে যাবে আর যা হতে time লাগবে তাকে টার মতন হতে দিবে অ্যান্ড পরের লাইন এ ছলে যাবে। পরে সেই সময় নেয়া কাজ হলে গেলে টার অউতপুত দেখাবে।

JavaScript এর সুরু দিকে আমরা function diye ai kaj kortam

```typescript
const cook = (food: string, done: (meal: string) => void) => {
  setTimeout(() => done(`Cooked ${food}`));
};

cook("rice", (rice) => {
  console.log(rice);
  cook("chicken", (chicken) => {
    clconsole.log(chicken);
    cook("dal", (dal) => {
      console.log(dal);
    });
  });
});
```

এখানে দেখা যায় এত কাজ করে আমাদের কত কোড লেখা লাগসে এখানে আরও line add করলেন তাইলে আমাদের এখানে একটা function callback hell create holo ja thik na তাই এর পর আমরা আরও ভাল করে করতে ছাইলে আমরা promise use করতে পারি।

> ### Prosie: the token is your hand <br> There are 3 stage <br> Pending : Still waiting, <br> Fulfilled : Success:resoleve, <br> Rejected : Error reject <br> We cannot serve you now. keep this token: you will get your food, or we will tell you why not.

```typescript
const cookAsync = (food: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (food === "") {
        reject(new Error("No food given"));
        return;
      }
      resolve(`Cooked ${food}`);
    }, 1000);
  });
};

cookAsync("rice")
  .then((rice) => {
    console.log(rice);
    return cookAsync("chicken");
  })
  .then((chicken) => console.log(chicken))
  .catch((error) => console.log("Problem:", error.message));

cookAsync("")
  .then((result) => console.log(result))
  .catch((error) => console.log("Problem:", error.message));
```

এটি আগের থেকে ভালো কিন্তু এখানে আনেক nested হইয়া যায় মাজে মাজে জার জন্য কোড লেখতে এবং বুজতে সমস্যা হয়। তাই আমারা সব থেকে ভালো উপায় Async/Awite use করব

```typescript
const cookAsync = (food: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (food === "") {
        reject(new Error("No food given"));
        return;
      }
      resolve(`Cooked ${food}`);
    }, 1000);
  });
};

const makeLunch = async () => {
  try {
    const rice = await cookAsync("rice");
    console.log(rice);

    const chicken = await cookAsync("chicken");
    console.log(chicken);

    //! নিছের পার্ট run করার জন্য এটা off করতে হবে কারন এটা reject হইতাসে অ্যান্ড এরর catch block এ চলে জাইতাসে।
    const nothing = await cookAsync("");
    console.log(nothing);

    // we can sent promise in one request
    const [dim, dal] = await Promise.all([cookAsync("dim"), cookAsync("dal")]);
    console.log(dim, dal);
  } catch (error) {
    console.log("Problem:", (error as Error).message);
  }
};

makeLunch();
```

# 18-9: Install Drizzle & Connect to PostgreSQL Part 1

শুরুতে আমরা postgresql কে on করব। then akta database create korbo.

```bash
CREATE DATABASE taskflow;
```

### Anatomy of a connection string :

> postgresql://postgres:mypassword@localhost:5432/taskflow

**postgresql://** --> Database type: like the country <br>
**postgres** --> Username: like your name <br>
**mypassword** --> Password: like the key <br>
**localhost** --> Host: like the area <br>
**5432** --> Port: like the house number <br>
**taskflow** --> Database name: like the flat number <br>

আমরা যদি আমাদের database এর password ar vetor spacial symble রাখি @,# তাইলে `p@ss` use না করে `p%40ss` use করব এখানে %40 mane @

Now we starting to install the Drizzle:

- `bun add -E drizzle-orm@rc`
- `bun add pg`
- `bun add -d -E drizzle-kit@rc`
- `bun add -d @types/pg`

# 18-10: Install Drizzle & Connect to PostgreSQL Part 2

এখন আমরা বুজব কোনটা কি কাজ করছেঃ

- **drizzle-orm**: Builds the query, keeps the types
- **pg + @types/pg**: The driver: Node.js to PostgreSQL bridge, with typescript types
- **PostgreSQL**: Stores the data
- **drizzle-kit**: Migrations and Drizzle Studio

### এই পার্ট এ taskflow যা যা করসি

- ent.ts file a DATABASE_URL set korsi
- src/db/index.ts file a drizzle import korsi from "drizzle-orm/node-postgres" and connection (obj ar vetor databaseUrl disi) and looger true korsi jate kon query run hobe amra bujte parbo
- src/index.ts file a database ke connect korsi
  18-11:
- src/db/schema/users.ts a usersTable create korlam

# 18-11: Drizzle Schema Anatomy – Your First Table

Tow languages for one identical table.

```sql
CREATE TABLE users(
  id integer,
  name varchar(255),
  age integer,
  email varchar(255)
);
```

and the TS code

```typescript
export const userTable = pgTable("users", {
  id: integer(),
  name: varchar({ length: 255 }),
  age: integer(),
  email: varchar({ length: 255 }),
});
```

### Data types: SQL, Drizzle and Typescript

|    SQL     |       Drizzle       |    TypeScript    |
| :--------: | :-----------------: | :--------------: |
|  integer   |      integer()      |      number      |
| varchar(n) | varchar({length:n}) |      string      |
|    text    |       text()        |      string      |
|  boolean   |      boolean()      |     boolean      |
| timestamp  |     timestamp()     |       Date       |
|    enum    |     pgEnum(...)     | union of strings |

# 18-12: Columns, Data Types & Constraints

```typescript
export const usersTable = pgTable("users", {
  id: integer(),
  name: varchar({ length: 255 }),
  age: integer(),
  email: varchar({ length: 255 }),
});
```

Here we can saw some problem like:

- id can be null or duplicate
- name can be duplicate
- age can be nagetive, dulicate and null
- email can also be duplicate and null

That's why we upgrade our users schema:

```typescript
export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  age: integer().notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
});
```

# 18-13: Drizzle Kit & Migrations – generate and migrate Part 1

root a amra drizzle.config.ts make korbo :

```typescript
import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema",
  dialect: "postgresql",
  dbCredentials: {
    // biome-ignore lint: This is definitely a string
    url: process.env.DATABASE_URL!,
  },
});
```

# 18-14: Drizzle Kit & Migrations – generate and migrate Part 2

There are tow type command for use Drizzle kit

```json
"db:generate": "drizzle-kit generate",
"db:migrate": "drizzle-kit migrate",
```

without drizzle.config.ts file this command is use less

# 18-15: push vs Migrations & Drizzle Studio

> There is a new command from drizzle kit `drizzle-kit push` এটা use করলে এটি সরাসরি আমাদের drizzle এর generate এর কাজ করে না এবং কোণও history ও রাখে না।

`bunx drizzle-kit push --explain`

> এখানে ও drizzle-kit push কমান্ড run করলে কি কি করত তা বলবে।

`bunx drizzle-kit studio`

> Ai command ti run korle drizzle-kit ar studio te niya jabe jekhane amra amder database, table dekhte and update etc kaj korte parbo chaile

# 18-16: Type-safe Queries & Inferred Types Part 1

INSERT A DATA :

```typescript
import { db } from "./db";
import { usersTable } from "./db/schema/users";

const main = async () => {
  const [created] = await db
    .insert(usersTable)
    .values({
      name: "Abdullah2",
      age: 22,
      email: "abdullah2@gmail.com",
      phone: "0178964562",
      address: "Dhaka",
    })
    .returning();
  console.log("Created:", created);

  await db.$client.end();
};

main();
```

GET ALL DATA & SINGEL DATA:

```typescript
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
```

# 18-17: Type-safe Queries & Inferred Types Part 2

UPDATED DATA & DELETE DATA:

```typescript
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
  // await db.delete(usersTable).where(eq(usersTable.email, "abdullah2@gmail.com"))

  await db.$client.end();
};

main();
```

see this 2 line of code :

```typescript
export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;
```

> `select` করার জন্য আমাদের type use করার জন্য আমরা **inferSelect** <br>`Updated` করার জন্য আমাদের type use করার জন্য আমরা **inferInsert**
