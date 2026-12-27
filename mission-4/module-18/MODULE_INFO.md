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

