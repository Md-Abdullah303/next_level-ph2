# 20-1: sendResponse: one shape for every reply

নির্দিষ্ট sendResponse function make না করলে। আমরা যখন অনেক API নিয়া কাজ করব তখন, response send করার সময় ভুল ডাঁটা জাইতে পারে, যা পরে সমস্যার কারন হতে পারে তাই আমরা একটা কেন্দ্র বানাবো টার জন্য।

Need to read this part:

- https://expressjs.com/en/5x/api/response/#resjson
- https://www.typescriptlang.org/docs/handbook/2/generics.html

```typescript
import { Response } from "express";

type TResponse<T> = {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
  // biome-ignore lint: can be any type, as it can be an object or a string
  error?: any;
};

export const sendResponse = <T>(res: Response, data: TResponse<T>) => {
  res.status(data.statusCode).json({
    success: data.success,
    message: data.message,
    data: data.data,
    error: data.error,
  });
};
```

# 20-2: sendResponse in the controllers

Now sendResponse function use in all res.status().json() code

# 20-3: Not-found route and async errors

Need to read this :

- https://expressjs.com/en/starter/faq/#how-do-i-handle-404-responses
- https://expressjs.com/en/guide/error-handling/#errors-in-asynchronous-code

# 20-4: The global error handler

Need to read this :

- https://expressjs.com/en/guide/error-handling/#writing-error-handlers

# 20-5: Known errors and the Postman collection

Need to read this :

- https://expressjs.com/en/guide/error-handling/#the-default-error-handler

new part in globalErrorHandler :

```typescript
const getStatusCode = (err: unknown): number => {
  if (typeof err === "object" && err !== null) {
    const raw =
      ("status" in err && typeof err.status === "number"
        ? err.status
        : undefined) ??
      ("statusCode" in err && typeof err.statusCode === "number"
        ? err.statusCode
        : undefined);

    if (raw !== undefined && raw >= 400 && raw < 600) {
      return raw;
    }
  }
  return 500;
};
```

# 20-6: From one table to many

![alt text](image.png)
![alt text](image-1.png)

# 20-7: The @/ alias

https://www.typescriptlang.org/tsconfig/#paths

![alt text](image-2.png)

# 20-8: profiles table: .references()

- https://orm.drizzle.team/docs/indexes-constraints#foreign-key
- https://orm.drizzle.team/docs/indexes-constraints#unique

# 20-10: todos table: boolean and enum

Make schema for todos

# 20-11: todos table: dates and index

todos table ar date : timestamp use kora dekhaise
