import { z } from "zod";
import { createUserSchema } from "./modules/users/user.validation";

export const result = createUserSchema.safeParse({
  name: "   ",
  age: -5,
  email: "abd",
});

if (!result.success) {
  console.log("Message: ", result.error.issues);
  console.log("error:", z.flattenError(result.error));
} else {
  console.log("Result:", result.data);
}
