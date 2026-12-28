আসসালামু আলাইকুম সবাইকে!

আজ থেকে শুরু হচ্ছে Mission 4 এর Module 19: Drizzle in a Real Express API: Layered CRUD। আজকে প্রথম ৬টি ভিডিও (19-1 থেকে 19-6) দেওয়া হচ্ছে, মোট প্রায় ১ ঘণ্টা ৪৫ মিনিট।

সবার আগে একটি অনুরোধ
এই Module এর বাকি ৬টি ভিডিও (19-7 থেকে 19-12: Update, Delete, Zod Validation আর Error Handling) আমরা পরে দিব (একসাথে দিলে আজ আরও প্রায় ১ থেকে ১.৫ ঘণ্টার ভিডিও যোগ হতো)। তার আগে জানতে চাই, Module 18 আর আজকের ৬টি ভিডিও আপনাদের কেমন লাগছে।

৬টি ভিডিও দেখা শেষ হলেই এই Form টি পূরণ করে ফেলুন। ২ মিনিটের মতো লাগবে, কোর্সে Enrol করা Email টি ব্যবহার করবেন।

Feedback Form: https://forms.gle/ZjALvPjXuuY3p4Pm7

আপনাদের Feedback অনুযায়ী ঠিক হবে, পরের ৬টি ভিডিও আর সামনের Module গুলো এখনকার বিস্তারিত ব্যাখ্যার পদ্ধতিতে হবে, নাকি আগের মতো Slide ছাড়া Hands-on Code-along পদ্ধতিতে। আমরা কি বেশি দ্রুত যাচ্ছি নাকি ধীরে, কোথায় বুঝতে পারছেন না, কোথায় আরও ব্যাখ্যা দরকার, যা সত্যিই মনে হচ্ছে সেটাই লিখবেন। আমাদের উন্নতির জায়গা আছে, আপনারা বললে আমরা বুঝতে পারব।

এই মিশনে কী আছে
এখন চলছে Mission 4: BECOME A SAAS PRODUCT ENGINEER। Module 18 থেকে 21 পর্যন্ত আমরা Drizzle ORM শিখব, আর Module 22 থেকে শুরু হবে Project এর Backend এর কাজ। Mission 3 তে যে Database শিখেছেন, সেটাকেই এবার TypeScript Project এর ভেতরে কাজে লাগাচ্ছি।

এই ৬টি ভিডিওতে কী শিখবেন
Module 18 এ আমরা Drizzle দিয়ে Script লিখেছিলাম, একবার Run করলেই কাজ শেষ। এবার সেই জ্ঞান দিয়ে একটা Express API বানাবো, যেটা সবসময় Request এর জন্য অপেক্ষা করবে।

REST এর নিয়ম, PUT আর PATCH এর পার্থক্য, ছয়টি Status Code (200, 201, 400, 404, 409, 500) আর Postman Setup
প্রথমে ইচ্ছে করেই সব Code app.ts এ লেখা (POST, GET আর GET by ID), তারপর সেখানকার চারটি সমস্যা নিজের চোখে দেখা
Mission 2 এর pg দিয়ে করা কাজগুলো Drizzle দিয়ে Repository তে লেখা
Service এ Business Rule, যেমন একই Email দ্বিতীয়বার আসলে আটকানো
Controller আর Router বানিয়ে app.ts কে আবার ছোট করা

সহজ করে মনে রাখুন: Route হচ্ছে Gatekeeper, Controller হচ্ছে Waiter, Service হচ্ছে Manager আর Repository হচ্ছে Storekeeper। Database এর সাথে কথা বলবে শুধু Repository।

একটি বিষয় আগে থেকে জেনে রাখুন। 19-3 এ যে চারটি সমস্যা দেখবেন, তার মধ্যে Duplicate Email আর সব Code এক ফাইলে থাকা, এই দুটো আজকের ভিডিওগুলোতেই Solve হবে। অসম্পূর্ণ বা ভুল Data আটকানোর কাজ পরের ৬টি ভিডিওতে। তাই ফাঁকা নাম বা মাইনাস বয়স Save হয়ে গেলে ভাববেন না যে আপনার Code এ ভুল আছে।

কেন এটা গুরুত্বপূর্ণ
ছোট Script এ সব Code এক ফাইলে রাখলেও চলে। Real Project এ সেটা চলে না। আজকের Layer গুলো শিখলে তিনটা সুবিধা পাবেন:

বদলানো সহজ: পরে Database Library বদলাতে হলে মূলত Repository ফাইলটা বদলাবেন
Debug করা সহজ: ভুল Status Code আসলে Controller, ভুল Data আসলে Repository দেখবেন
Team এ কাজ করা সহজ: একেকজন একেক ফাইলে কাজ করতে পারবেন

আর Interview তে খুব স্বাভাবিক একটা প্রশ্ন, “Controller, Service, Repository আলাদা রাখলেন কেন?” এই ভিডিওগুলো শেষে উত্তরটা নিজের ভাষায় দিতে পারা চাই।

সামনে কোথায় কাজে লাগবে
19-7 থেকে 19-12 তে এই একই Project এ Update, Delete, Zod Validation আর Error Handling যোগ হবে
Module 20 তে Relations, Seeding আর Relational Queries
Module 22 থেকে আমাদের Project এর Backend বানানোর কাজ

কোন ভিডিও কতটা গুরুত্বপূর্ণ
কোনো ভিডিও Skip করবেন না। তবে কোথায় বেশি সময় দিবেন সেটা বুঝে নিন।

19-1 Module Introduction (৭ মিনিট): পুরো Module এ আমরা কোথায় যাচ্ছি সেটা বুঝবেন
19-2 REST Principles, Status Codes and Postman Setup (১৭ মিনিট): ভিত্তি। পরের সব Test এই Setup দিয়েই করবেন
19-3 Users CRUD Inside app.ts (১৯ মিনিট): অবশ্যই নিজে Type করবেন
19-4 Migrating Mission 2’s pg Code to Drizzle (২১ মিনিট): অবশ্যই নিজে Type করবেন
19-5 Separation of Concerns (২১ মিনিট): সবচেয়ে বেশি মনোযোগ দিন। কোন কাজ কোন Layer এর, এটা না বুঝলে সামনের Module গুলো কঠিন লাগবে
19-6 Controller and Routes (২১ মিনিট): সব Layer এখানে একসাথে জোড়া লাগবে

কীভাবে আর কত সময় নিয়ে শিখবেন
তিনটি Session এ ভাগ করে নিন। NexBook ও এভাবেই সাজানো।

Session 1: 19-1 আর 19-2
Session 2: 19-3 আর 19-4
Session 3: 19-5 আর 19-6

ভিডিও ১ ঘণ্টা ৪৫ মিনিটের হলেও শিখতে অন্তত তার দ্বিগুণ সময় রাখুন, যেমন ৪ ঘণ্টার একটা Module এর জন্য অন্তত ৮ ঘণ্টা। এটা Netflix এর Movie না যে টানা দেখে গেলেই হবে। Pause করুন, নিজে লিখুন, Run করুন, তারপর সামনে যান।

২ দিনের মধ্যেই শেষ করতে হবে এমন বাধ্যবাধকতা নেই। যেদিন নতুন Module নেই সেই দিনগুলো আর Extra Practice Day গুলো কাজে লাগান। Job বা পড়াশোনার পাশাপাশি যারা করছেন, নিজের মতো একটা Routine বানিয়ে ফেলুন। Plan করতে সমস্যা হলে Support Session এ আসুন, আমরা সাহায্য করব।

আপনাদের Feedback আমরা পড়েছি
গত দুই দিনে গ্রুপের Post আর Comment এ আপনারা যা লিখেছেন, আমরা মন দিয়ে পড়েছি। সময় নিয়ে বিস্তারিত জানানোর জন্য সবাইকে ধন্যবাদ। কেউ কেউ বলেছেন গভীরে বোঝানোটা ভালো লেগেছে, Interview face করতে এটা দরকার। আবার অনেকে কষ্টের জায়গাগুলোও বলেছেন। সেগুলো নিয়েই একটু কথা বলি।

ভিডিওগুলো কি পুরোনো?
না, সব ভিডিওই নতুন Record করা। Module 18 এর ভিডিওগুলো আপনারা পাওয়ার মাত্র কয়েকদিন আগে Record করা। Repository র package.json খুলে Version মিলিয়ে দেখতে পারেন (Express 5, Drizzle ORM 1.0.0-rc.6, TypeScript 7)। Code গুলোও আমার নিজের লেখা, আপনাদের এই Project এর জন্যই। তারপরও কোনো জায়গা পুরোনো মনে হলে ঠিক কোন জায়গাটা, সেটা জানাবেন। আমরা Check করব।

Code আগে Record করা হয় কেন?
প্রতিটি ভিডিওতে দুটি অংশ আছে, Code লেখা আর বোঝানো। Code লেখার অংশটুকু আমি আগে শুরু থেকে হাতে Type করে Record করি, তারপর সেটা সামনে রেখে থেমে থেমে বুঝিয়ে বলি। সময় বাঁচাতে Copy-Paste করেও দেখানো যেত। কিন্তু আমরা চেয়েছি একটা Code ধাপে ধাপে কীভাবে লেখা হয় সেটাও আপনারা দেখুন। আবার লিখতে লিখতে একসাথে বোঝাতে গেলে অনেক কথা বাদ পড়ে যায়। দেশ-বিদেশের অনেক জনপ্রিয় Creator ও এভাবেই গুছিয়ে Content বানান।

Slide এর সাথে Code মেলাতে কষ্ট হচ্ছে?
কেউ কেউ জানিয়েছেন Code দ্রুত গিয়েছে, আবার Screen এ Slide আটকে আছে অথচ কথা হচ্ছে আগের Code নিয়ে। Module 18 এ Code দেখানোর অংশটা হয়তো ভালো হয়নি, সেটা আমরা মেনে নিচ্ছি। Module 19 এর এই ৬টি ভিডিওতে Code ধীরে দেখানো হয়েছে, আর লেখার পর পুরো Code সামনে রেখে আবার বোঝানো হয়েছে।

এই Module এর পরের ৬টি ভিডিওতেও Code এর অংশ আগে Record করা থাকবে, তবে Documentation, console.log আর Code মিলিয়ে দেখানো হবে। আর সামনের Module গুলোতে সময়ের মধ্যে যতটুকু সম্ভব আমরা চেষ্টা করব (Feedback দেখে পদ্ধতি চূড়ান্ত হবে):

আরও বেশি Live Coding আর Interactive ব্যাখ্যা
যে জায়গার কথা বলা হচ্ছে, সেটা সরাসরি Point করে দেখানো
ধাপে ধাপে console.log করে আর Documentation খুলে দেখানো

এত "কেন" বোঝানো হচ্ছে কেন?
শুধু Code কাজ করলেই হচ্ছে না। এই পাঁচটা প্রশ্নের উত্তর আপনার জানা দরকার:

এই Code কেন লিখলাম?
এই জায়গাতেই কেন লিখলাম?
ভেতরে কীভাবে কাজ করছে?
না লিখলে কী সমস্যা হতো?
অন্য কোনোভাবে কি করা যেত?

একটা বাস্তব উদাহরণ দেই। Batch 7 এর একজনকে Interview তে জিজ্ঞেস করা হয়েছিল, “Database URL এর মধ্যে কি Password লাগে?” তিনি Project এ Database URL ব্যবহার করেছেন, Database connect করেছেন, কিন্তু উত্তরটা দিতে পারেননি। এই কারণেই Database URL এর মতো জিনিসও ভেঙে ভেঙে দেখানো হয়েছে। Code এখন AI দিয়েও লিখিয়ে নেওয়া যায়, কিন্তু Interview Board এ সেই Code ব্যাখ্যা করতে গিয়ে অনেকে আটকে যান।

Module এত লম্বা কেন?
একটা Concept, তার Implementation আর ব্যাখ্যা মিলিয়ে অনেক সময় একটা ভিডিও ১৫ থেকে ২০ মিনিট হয়ে যায়। একই Code বারবার লিখে দেখালে আরও বড় হতো। আমাদের সামনে তিনটা পথ ছিল: Content কমানো, ব্যাখ্যা কমানো, অথবা কোর্সের সময় অনেক বাড়ানো। আমরা এই তিনটার মধ্যে একটা Balance রাখার চেষ্টা করছি।

আমরা চাইলে Biome, Async এর Refresher, Type Safety, Migration এর মতো Topic বাদ দিয়ে Module ছোট করতে পারতাম, আমাদের কাজও কমত। কিন্তু Professional কাজে এগুলো লাগে, বাদ দিলে ক্ষতিটা আপনাদের শেখার হতো।

আগের চেয়ে কঠিন লাগছে কেন?
Mission 1 এ TypeScript এর Foundation আর Mission 3 এ Database এর Fundamentals শিখেছেন। Mission 4 হচ্ছে Mission 2 এর মতো Project Based Learning, যেখানে আগের শেখাগুলো একসাথে কাজে লাগিয়ে একটা Real World Application বানাতে হচ্ছে। Level 1 আর Level 2 এর Difficulty ও একরকম না। তাই বুঝতে আর Practice করতে বেশি সময় লাগা স্বাভাবিক।

AI, YouTube, Documentation দেখতে হচ্ছে কেন?
আমরা রাস্তাটা দেখাচ্ছি: Curriculum, Project, Assignment, Feedback, Conceptual Session আর Support। তবে রাস্তার অনেক বাধা আপনাকে নিজের হাতে সরাতে হবে। একটা Concept বোঝার পর Documentation পড়া, AI এর সাথে আলোচনা করা, অন্য কারও ব্যাখ্যা দেখা, এগুলো Learning Process এরই অংশ। চাকরিতে গিয়ে এমন অনেক Technology নিয়ে কাজ করতে হবে যেটা কেউ হাতে ধরে শেখাবে না।

Reading Material আর নিজের গতি নিয়ে
NexBook এর মতো Reading Material কারও কাজে লাগছে, কারও ভালো লাগছে না। আপনার কোনটা কাজে লাগছে আর কোনটা লাগছে না, Feedback Form এর শেষের ঘরে লিখে দিন। আর যাদের মনে হচ্ছে আপনি হয়তো Slow Learner, এমনটা ভাবার দরকার নেই। প্রত্যেকের শেখার গতি আলাদা। কোথায় আটকাচ্ছেন সেটা নিয়ে Support Session এ আসুন।

একটু Reality Check
AI খুব দ্রুত সবকিছু বদলে দিচ্ছে। দুই দিন পরপরই নতুন Update আসছে, ছয় মাস বা এক বছর পরে অনেক কিছুই অন্যরকম হয়ে যাবে। একটা Skill শিখতেই যদি এক দেড় বছর লেগে যায়, ততদিনে Industry র চাওয়া বদলে যেতে পারে। তাই অল্প সময়ে নতুন জিনিসের সাথে Adapt করার ক্ষমতাটা এখন থেকেই বাড়াতে হবে।

শুধু Basic জেনে Job পাওয়া এখন কঠিন, Beginner Position এর জন্যও অনেক Advanced জিনিস চাওয়া হচ্ছে। নিজেকে একটা প্রশ্ন করুন, AI যদি এত কিছু পারে, তাহলে আমি বাড়তি কী পারি? সেই বাড়তি জায়গাটা তৈরি হয় ভেতরের ব্যাপারগুলো বোঝা, সিদ্ধান্ত নিতে পারা আর গুছিয়ে বুঝিয়ে বলতে পারা থেকে।

তাই Comfort Zone থেকে বের হতে হবে। কঠিন লাগছে বলে ছেড়ে দেওয়া কোনো সমাধান না। আমরা জানি অনেকের Job আছে, পরীক্ষা আছে, পড়াশোনা আছে, আর সবার পরিস্থিতি আমাদের জানা নেই। নিজের মতো করে একটা Routine সাজিয়ে নিন। না পারলে আমাদের কাছে আসুন, একসাথে সাজিয়ে দিব।

আপনারা কষ্টের টাকা দিয়ে এই কোর্সে এসেছেন। সেটা কাজে লাগাতে হলে সময় আর Dedication দুটোই দিতে হবে। আমরা গভীরে গিয়ে বোঝানোর কষ্টটা করছি, আপনাদের কাছ থেকেও সেই চেষ্টাটা চাই। Serious ভাবে লেগে থাকুন, ইনশাআল্লাহ আপনারা পারবেন।

নিজে আরও যেগুলো পড়বেন
আপনাদের প্রস্তাব অনুযায়ী, ভিডিওর বাইরে এই Topic গুলো নিজে ঘেঁটে দেখুন:

Express Routing, app.use আর mount path
Express এর Request আর Response
HTTP Status Code (MDN)
Postman Variables আর Environment
Drizzle Select
Drizzle Insert আর returning
TypeScript Narrowing, তাহলে ok: true as const কেন লিখলাম বুঝতে পারবেন

ভাবার মতো একটা প্রশ্ন: দুইটা Signup প্রায় একই সময়ে আসলে দুটোই Email Check পার হয়ে যেতে পারে। তখন কী হবে, আর UNIQUE Constraint কেন দরকার?

Resource গুলো: কী, কেন, কখন
১. NexBook - Module 19 Part 1
https://drive.google.com/file/d/1PmfO9S_slbCuq3glCH3hJKLAGXHgT0C9/view

কী: ভিডিওর লিখিত সঙ্গী। Setup, Status Code, প্রতিটি Lesson এর Code, Debug করার উপায়, Self Check আর Practice Log আছে
কেন: একটা লাইন দেখার জন্য বারবার ভিডিও টানতে হবে না
কখন: প্রতিটি Session এর সময় পাশে খুলে রাখুন, শেষে Self Check করুন

২. Interview Lab - Volume 2
https://drive.google.com/file/d/1BmE2_ccW-ZI-kfrQgbpYaZ6M2mppmSRs/view

কী: ১৪৪টি Interview প্রশ্ন (Basic, Applied, Tricky), তিনটি Mock Interview Round আর AI কে Interviewer বানানোর Prompt
কেন: বুঝেছি মনে হওয়া আর গুছিয়ে বলতে পারা এক জিনিস না
কখন: Session শেষ করে সেই অংশের প্রশ্নগুলোর উত্তর মুখে বলুন

কোন Session এর পর কোন প্রশ্ন:

19-1, 19-2 এর পর: Q001 থেকে Q048
19-3, 19-4 এর পর: Q049 থেকে Q108
19-5, 19-6 এর পর: Q109 থেকে Q144

হাতে ১০ মিনিট থাকলে Q045, Q033 আর Q115 দিয়ে শুরু করুন।

৩. Module 19 Part 1 Repository
https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-19-part-1

কী: 19-6 শেষে Project যেমন হওয়ার কথা ঠিক তেমন। সাথে Postman Collection আছে, আর README তে সাধারণ সমস্যাগুলোর সমাধান দেওয়া আছে
কেন: নিজের Code মিলিয়ে দেখার জন্য
কখন: আগে নিজে লিখুন। আটকে গেলে মিলিয়ে দেখুন, বা নতুন করে শুরু করতে ব্যবহার করুন

শুরু করবেন আপনার Module 18 শেষের Project থেকে। সেটা না থাকলে এখান থেকে নিতে পারেন: https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-18-finished

কোন ভিডিওর Code কোন File এ:

19-2: postman ফোল্ডার
19-3: src/app.ts (19-3 শেষের এক ফাইলের রূপটা README র নিচের দিকে আছে)
19-4: user.repository.ts
19-5: user.service.ts
19-6: user.controller.ts, user.routes.ts আর app.ts

প্রথমবার ভিডিও Pause করে করে লিখুন, আটকে গেলে File দেখে লিখুন। তারপর File বন্ধ রেখে নিজে আরেকবার লিখে দেখুন।

Setup এ দুটি জিনিস খেয়াল রাখবেন:

NexBook এ Database এর নাম taskflow19, আর README তে taskflow। যেই নামেই বানান, .env এর DATABASE_URL এ সেই একই নাম দিবেন
Password এ @ থাকলে URL এ তার জায়গায় %40 লিখবেন

তারপর পরপর চালান: bun install, bun run db:migrate, bun run dev

আটকে গেলে
আগে NexBook এর Debug অংশ আর README র সমস্যার তালিকাটা দেখুন। তারপরও না হলে কী চেষ্টা করেছেন আর ঠিক কোন জায়গায় কী Error আসছে, সেটা নিয়ে Support Session এ চলে আসুন।

শেষে আবার মনে করিয়ে দিচ্ছি, ৬টি ভিডিও দেখে Feedback Form টি পূরণ করবেন কাইন্ডলি: https://forms.gle/ZjALvPjXuuY3p4Pm7

সবার জন্য অনেক অনেক শুভকামনা। Happy Coding!
