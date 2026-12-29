import * as z from "zod";

const name = true;

const nameSchema = z.string();

const result = nameSchema.safeParse(name);
console.log(result.error?.issues[0]?.message);
