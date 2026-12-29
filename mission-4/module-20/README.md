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
