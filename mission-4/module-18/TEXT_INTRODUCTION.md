আসসালামু আলাইকুম সবাইকে!

আজ থেকে শুরু হচ্ছে আমাদের নতুন Mission 4: BECOME A SAAS PRODUCT ENGINEER, আর প্রথম মডিউল Module 18: Drizzle ORM Essentials: Setup, Schema & Migrations! এই মডিউলে ১৭টি ভিডিও আছে।

Mission 3 এ আপনারা নিজের হাতে SQL লিখেছেন। এবার সেই শেখাটাই কাজে লাগিয়ে TypeScript project এর ভেতর থেকে database এর সাথে কাজ করা শিখবো। আর পুরো Mission 4 জুড়ে আমরা একটি project, TaskFlow, একটু একটু করে বড় করবো।

১৭টা ভিডিও দেখে ভয় পাচ্ছেন?

একদম ভয় পাওয়ার কিছু নেই। সবগুলো একবসায় শেষ করতে হবে না। মোট প্রায় ৪ ঘণ্টার মতো ভিডিও, আর অনেকগুলো topic ছোট ছোট দুই Part এ ভাগ করা আছে। আপনি চাইলে ৪টা Session এ ভাগ করে নিতে পারেন:

Session 1: 18-1 থেকে 18-4 (Introduction, Why Drizzle, Starter Pack & Bun)। প্রায় ৫৪ মিনিট। লক্ষ্য: server চালানো।
Session 2: 18-5 থেকে 18-8 (Biome, Async Refresher)। প্রায় ৫১ মিনিট। লক্ষ্য: code format হওয়া আর async flow বোঝা।
Session 3: 18-9 থেকে 18-15 (PostgreSQL connection, Schema, Constraints, Migrations, push ও Studio)। প্রায় ১ ঘণ্টা ৪৯ মিনিট। লক্ষ্য: database এ নিজের প্রথম table তৈরি করা। চাইলে এই Session টা দুই দিনে ভাগ করে নিন।
Session 4: 18-16 ও 18-17 (Type-safe Queries & Inferred Types)। প্রায় ৩২ মিনিট। লক্ষ্য: Insert, Select, Update, Delete নিজে চালানো।

কোন ভিডিওগুলোতে বেশি মনোযোগ দেবেন?

সবগুলো ভিডিওই দেখবেন। তবে এই মডিউলের মূল ভিত্তি হচ্ছে নিচেরগুলো, এগুলো দেখার সময় সাথে সাথে নিজে code করবেন:

18-9, 18-10: Drizzle install ও PostgreSQL connection
18-11, 18-12: Schema, Data Types ও Constraints
18-13, 18-14: Drizzle Kit দিয়ে generate ও migrate
18-16, 18-17: Type-safe Query ও Inferred Types

18-7 ও 18-8 (async/await) আগে থেকে ভালো পারলে রিভিশন হিসেবে দেখে নিন। আর এখনো কনফিউশন থাকলে সময় নিয়ে দেখবেন, কারণ database এর প্রতিটা query তে এটা লাগবে।

NexBook: ভিডিওর পাশে আপনার সহায়ক গাইড

https://drive.google.com/file/d/1YlElCdBG_7X4Uypl4pld93lra3cc7N7M/view?usp=sharing

এটা Module 18 এর সাজানো একটি গাইড (৩০ পৃষ্ঠা)। এখানে short notes, command, code, debug desk আর নিজের কাজ যাচাই করার checklist আছে।

ভিডিও দেখে ভয় লাগলে আগে NexBook টা একটু দেখে নিন, একটা ধারণা হয়ে যাবে। তারপর ভিডিও দেখুন।
আবার আগে ভিডিও দেখে পরে রিভিশনের জন্যও NexBook ব্যবহার করতে পারেন। দুইভাবেই ঠিক আছে।
কোনো error এ আটকে গেলে পৃষ্ঠা ২৫ এর Debug Desk দেখুন।
পরের দিন আবার কোথা থেকে শুরু করবেন বুঝতে না পারলে পৃষ্ঠা ২৯ দেখুন।
PDF টি download করে Adobe Acrobat Reader এ খুললে টিক দিয়ে progress রাখতে পারবেন।

Interview Lab (Volume 1): Interview এর প্রস্তুতি

https://drive.google.com/file/d/1ejJH8X7ZQCAfn6aBt-pizj0vZqNwovFu/view?usp=sharing

এখানে JavaScript থেকে শুরু করে Drizzle পর্যন্ত topic ভিত্তিক ৪৮০টি interview প্রশ্ন আছে। সব একসাথে শেষ করার জন্য না, পুরো journey তে একটু একটু করে practice করবেন।

এই মডিউলের ভিডিও শেষ করে Drizzle অংশ (পৃষ্ঠা ৪২ থেকে ৪৪, Q445 থেকে Q480) দিয়ে শুরু করুন।
উত্তর প্রথমে নিজের ভাষায় বলুন, তারপর একটা example দিয়ে English এ ৬০ সেকেন্ডে বোঝানোর চেষ্টা করুন।

GitHub Repository: কোনটা কখন লাগবে?

১. Starter Pack: এখান থেকেই শুরু করবেন (ভিডিও 18-3)। Express 5, TypeScript আর Bun দিয়ে সাজানো একটি পরিষ্কার server, এতে এখনো database বা Drizzle নেই।

https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-starter

২. Practice Files: ভিডিও দেখার সময় যে ছোট ছোট file গুলো লাগবে সেগুলো এখানে আছে। আগে নিজে লিখে চালান, আটকে গেলে মিলিয়ে দেখুন। এগুলো আপনার TaskFlow project এ commit করবেন না। আর 05-update-without-where-DANGER.ts file টি ইচ্ছা করে রাখা একটি ভুলের উদাহরণ, চালালে সব user এর age বদলে যাবে।

https://github.com/Apollo-Level2-Web-Dev/L2B8-module-18-practice-files

৩. Module 18 Finished: মডিউল শেষে project টা যেমন হওয়ার কথা, ঠিক তেমন। কোথাও আটকে গেলে মিলিয়ে দেখবেন, শুরুতেই copy করবেন না। Module 19 এই project থেকেই শুরু হবে।

https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-18-finished

ভিডিও নম্বর নিয়ে কনফিউশন হলে

NexBook এর lesson heading আর repository র README তে নম্বর 18-1 থেকে 18-11 পর্যন্ত আছে। ওয়েবসাইটে দুই Part আলাদা ভিডিও হওয়ায় নম্বর 18-1 থেকে 18-17। এভাবে মিলিয়ে নিন (Lesson → ওয়েবসাইটের ভিডিও):

Lesson 18-1, 18-2 → ভিডিও 18-1, 18-2
Lesson 18-3 → ভিডিও 18-3, 18-4
Lesson 18-4 → ভিডিও 18-5, 18-6
Lesson 18-5 → ভিডিও 18-7, 18-8
Lesson 18-6 → ভিডিও 18-9, 18-10
Lesson 18-7, 18-8 → ভিডিও 18-11, 18-12
Lesson 18-9 → ভিডিও 18-13, 18-14
Lesson 18-10 → ভিডিও 18-15
Lesson 18-11 → ভিডিও 18-16, 18-17

এই মডিউলে আমরা যা শিখবো:

Starter Pack আর Bun: package.json, scripts, dependencies
Biome দিয়ে code format ও lint
Callback, Promise আর async/await
Raw SQL থেকে ORM এ আসা, আর কেন Drizzle
Drizzle install করে PostgreSQL এর সাথে connect করা
pgTable দিয়ে schema, column, data type ও constraint
Drizzle Kit দিয়ে generate ও migrate, push আর Drizzle Studio
Type-safe Query ও Inferred Types

কেন এটা গুরুত্বপূর্ণ:

বাস্তব project এ database এর structure সময়ের সাথে বদলায়। Schema আর migration ঠিকমতো জানলে সেই পরিবর্তন গুছিয়ে রাখতে পারবেন, আর type support থাকায় অনেক ভুল code লেখার সময়ই ধরা পড়বে।

এখন থেকে কীভাবে শিখবেন:

ভিডিও থামিয়ে থামিয়ে নিজে code লিখুন, শুধু দেখে যাবেন না।
Practice database ব্যবহার করুন। .env file কখনো push করবেন না, screenshot এও password দেখাবেন না।
Update বা Delete করার আগে একই শর্তে Select করে দেখে নিন। WHERE ছাড়া চালালে সব row বদলে বা মুছে যেতে পারে।
নিজে ২০-৩০ মিনিট চেষ্টার পরও আটকে থাকলে কী চেষ্টা করেছেন আর error message সহ Support Session এ চলে আসুন। পাঠানোর আগে password ঢেকে নেবেন।

নতুন Mission দেখে চাপ নেওয়ার দরকার নেই। আজকে শুধু Session 1 দিয়ে শুরু করুন। Browser এ নিজের server এর JSON response টা দেখতে পেলেই বুঝবেন, শুরুটা হয়ে গেছে। এরপর একটা একটা করে এগিয়ে যান, আমরা সাথে আছি।

সবার জন্য অনেক অনেক শুভকামনা। Happy Coding!
