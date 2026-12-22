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
