# 19.5-1: Update and Delete with Drizzle - Returning Rows and Checking Email Ownership

- user.service এ updated function create
- user.service এ deleteUser function create

# 19.5-2: PATCH and DELETE Controllers - Testing in Postman and Spotting a Double Response

https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status

- user.controller এ updatedUser function create
- user.controller এ deleteUser function create
- user.router এ end-point create

# 19.5-3: Debugging Express in VS Code - Breakpoints and the Missing Return

https://code.visualstudio.com/docs/nodejs/nodejs-debugging#_javascript-debug-terminal

vs code debuger use kore dekhano hoise

# 19.5-4: Getting Started with Zod - Schemas and Runtime Validation with parse

For install ZOD use : `bun add zod`

আমাদের client থেকে ডাঁটা আসার সময় আনেক সময় user bed user আসে তারা সঠিক ডাঁটা দেয় না, এর এই ডাঁটা যদি আমাদের database এ প্রবেশ করে তাহলে অনেক বড় সমস্যা হইয়া যাবে। তাই আমরা ZOD use করে থাকি, এখানে আমরা ২ টি কাজ করে থাকিঃ

১। zod schema create: অর্থাৎ আমাদের client থেকে আসা ডাঁটা কেমন হতে হবে আমরা তা নিরধারন করে দেই আখানে।
২। zod parsing data: এখানে আমরা আমাদের schema use করে দেখি যেই ডাঁটা আসছে সেটা কি আমাদের schema পাস করে আস্তে পারসে নি? যদি আস্তে পারে তাইলে তাকে সামনে জাইতে দিবো নাইলে তাকে error client কে send করে দিবো।

# 19.5-5: parse vs safeParse - Reading Zod Issues and Transforming Strings

string নিয়া schema make and parsing, safeperse also string ar opor amra ki ki operation korte pari ta dekhaise

# 19.5-6: Building a User Schema with z.object, Integer Rules and Email Validation

https://zod.dev/api?id=integers#integers

number, email, objects নিয়া schema make and parsing also string ar opor amra ki ki operation korte pari ta dekhaise

```typescript
z.int(); // restricts to safe integer range
z.int32(); // restrict to int32 range
z.number();
z.email();
// all properties are required by default
const Person = z.object({
  name: z.string(),
  age: z.number(),
});

type Person = z.infer<typeof Person>;
// => { name: string; age: number; }
```

# 19.5-7: From Zod Issues to HTTP 400 - Field Errors with z.flattenError

```typescript
const flattened = z.flattenError(result.error);
// { errors: string[], properties: { [key: string]: string[] } }

{
  formErrors: [ 'Unrecognized key: "extraKey"' ],
  fieldErrors: {
    username: [ 'Invalid input: expected string, received number' ],
    favoriteNumbers: [ 'Invalid input: expected number, received string' ]
  }
}
```

# 9.5-8: Custom Zod Messages and TypeScript Input Types with z.infer

https://zod.dev/error-customization

```typescript
import * as z from "zod";

const result = z.string().safeParse(12); // { success: false, error: ZodError }
result.error.issues;
// [
//   {
//     expected: 'string',
//     code: 'invalid_type',
//     path: [],
//     message: 'Invalid input: expected string, received number'
//   }
// ]
```

![alt text](image.png)

# 19.5-9: Reusable Express Validation with validateRequest and safeParseAsync

https://expressjs.com/en/5x/guide/using-middleware/

Middleware functions can perform the following tasks(middleware function কি কি করতে পারে):

Execute any code.
Modify the request and response objects.
End the request-response cycle.
Pass control to the next middleware function.

> If a middleware function does not end the request-response cycle, it must call next() to pass control to the next middleware function. Otherwise, the request will be left hanging.

# 19.5-10: Validating PATCH Requests with exactPartial and refine

![alt text](image-1.png)
![alt text](image-2.png)

partial():

> কোনো schema-এর সব property কে optional (key?: type | undefined) করে নতুন schema তৈরি করে। অর্থাৎ, value না দিলেও চলে, আবার সরাসরি undefined পাঠালেও accept করে।

exactPartial():

> এটিও সব property কে optional করে, কিন্তু strictly—অর্থাৎ key টা বাদ দেওয়া (omit করা) যাবে, কিন্তু ইচ্ছে করে undefined value পাঠালে error দিবে (key?: type, undefined allow করে না)।

এক লাইনে মনে রাখার ট্রিক:

> partial() = বাদ দেওয়া যাবে + undefined পাঠানো যাবে ✅ <br> exactPartial() = শুধু বাদ দেওয়া যাবে, undefined পাঠানো যাবে না ❌

![alt text](image-3.png)
