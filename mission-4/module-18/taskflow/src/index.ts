import { createUserSchema } from "./modules/users/user.validation";

export const result = createUserSchema.safeParse({
  name: "   ",
  age: -5,
  email: "abd",
});

console.log(result.error?.issues);
