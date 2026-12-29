আসসালামু আলাইকুম সবাইকে!

আজকে দেওয়া হলো Mission 4 এর Module 20: sendResponse, Error Handling and First Relations। মোট ১২টি ভিডিও, প্রায় ২ ঘণ্টা ১৫ মিনিট।

আগের Module Text Instruction এ বলেছিলাম sendResponse, Global Error Handler আর Not Found এর কাজগুলো পরের Module এ করব। সেগুলো এই Module এ আছে। তার সাথে শুরু হচ্ছে এক Table থেকে অনেক Table, অর্থাৎ Relation।

একটা ছোট প্রশ্ন দিয়ে শুরু করি
একবার URL এ users এর জায়গায় usres লিখলেন। আরেকবার URL ঠিক আছে, কিন্তু যে User খুঁজছেন সে নেই। দুইবারই Postman এ 404। এবার বলুন তো, কোন Request টা Database পর্যন্ত গেল? উত্তরটা 20-3 দেখলেই বলতে পারবেন।

এই Module এ কী শিখবেন
sendResponse দিয়ে সব Reply এর একই আকার, সাথে Generic Type এর ব্যবহার
Not Found Route, আর Express 5 এ Async Error কীভাবে ধরা পড়ে
Global Error Handler, কোন ভুলে 400, 404 আর কখন 500, আর Postman Collection
@/ Alias দিয়ে ছোট আর পরিষ্কার Import
profiles Table: Foreign Key, references, unique আর cascade
todos Table: boolean, enum, timestamp আর index
1:1, 1:N আর N:N Relation

কেন এটা গুরুত্বপূর্ণ
API এর Reply একেক জায়গায় একেক রকম হলে Frontend এর কষ্ট বাড়ে। আবার সব ভুলকে 500 বললে কে ভুল করেছে, Client নাকি Server, সেটা বোঝা যায় না। আর Real Project এ Data এক Table এ থাকে না। Interview তেও Error Handling আর Database Relation থেকে প্রশ্ন আসা খুব স্বাভাবিক।

সামনে কোথায় কাজে লাগবে
profiles আর todos এর Schema এই Module এ শুধু লেখা হয়েছে, এখনো Migrate করা হয়নি, তাই Postman এ এই দুইটার কোনো Endpoint পাবেন না। পরের Module গুলোতে ধাপে ধাপে Tags, Migration, Relation, Sample Data আর API আসবে ইনশাআল্লাহ।

কোন ভিডিও আগে, কোনটা পরে
কোনো ভিডিও বাদ দিবেন না। তবে সবগুলোর গুরুত্ব সমান না, তাই সময় কম থাকলে এভাবে আগাতে পারেন।

সবচেয়ে গুরুত্বপূর্ণ: আগে দেখবেন

20-1 sendResponse: one shape for every reply (১৫ মিনিট): পরের সব কাজে এটা লাগবে
20-2 sendResponse in the controllers (৫ মিনিট): Reply পাঠানোর পর return কেন লাগে, খেয়াল করুন
20-3 Not-found route and async errors (৮ মিনিট): দুই রকম 404 এর পার্থক্য
20-4 The global error handler (৭ মিনিট): চারটা Parameter কেন লাগে
20-5 Known errors and the Postman collection (২০ মিনিট): Error থেকে সঠিক Status Code বের করা
20-6 From one table to many (১০ মিনিট): কেন এক Table এ সব রাখা যায় না
20-8 profiles table: .references() (১০ মিনিট): Foreign Key আর unique
20-10 todos table: boolean and enum (৯ মিনিট): 1:N Relation এর Schema
20-12 Relations: 1-1, 1-N, N-N (১৮ মিনিট): নিজে কাগজে Table এঁকে মিলিয়ে দেখুন
পরে দেখলেও হবে: তবে পরের Module এর আগে

20-7 The @/ alias (৯ মিনিট): ছোট বিষয়। তবে Schema File গুলোতে @/ দিয়ে Import আছে, তাই না বুঝলে আগে এটা দেখে নিবেন
20-9 profiles table: data and types (৩ মিনিট): বাকি Column আর Type
20-11 todos table: dates and index (১৩ মিনিট): timezone আর index

ভিডিওর কয়েকটা জায়গায় ছোট সংশোধন
ভিডিওগুলো দেখার সময় নিচের জায়গাগুলো একটু মিলিয়ে নেবেন।

20-8 (profiles Table): ভিডিওতে বলা হয়েছে notNull দিলে প্রতিটি User এর Profile থাকতেই হবে। আসলে তা না। notNull মানে প্রতিটি Profile এর একজন User থাকতে হবে। User তৈরি করে Profile না বানালেও চলবে। আর unique আছে বলে একজন User এর একটার বেশি Profile হবে না।
20-11 (index): todos Table এ user_id unique না, কারণ একজন User এর অনেক Todo থাকতে পারে। এখানে খোঁজা দ্রুত করার জন্য শুধু index দেওয়া হয়েছে। Index দিলেই Column টা unique হয়ে যায় না।
20-11 (index এর Callback): pgTable এর তৃতীয় Parameter এর Callback এ যে Table টা পাচ্ছেন, সেটা ওই মুহূর্তে যে Table বানাচ্ছেন সেটাই। এখানে সেটা todos, users না।
20-11 (TodoPriority Type): (typeof priorityEnum.enumValues)[number] থেকে কোনো Array Type পাওয়া যায় না। পাওয়া যায় "low" | "medium" | "high", অর্থাৎ এই তিনটার যেকোনো একটা।

৩ দিনের Study Plan
এটা শুধু একটা Structure। সবাইকে ঠিক এভাবেই করতে হবে, এমন না। আপনার সময় আর সুবিধা অনুযায়ী সাজিয়ে নিবেন। সময়ের হিসাবগুলোও আনুমানিক।

Session 1, আজ (২৮ ডিসেম্বর): 20-1 থেকে 20-4। ভিডিও প্রায় ৩৫ মিনিট, Practice প্রায় ১ ঘণ্টা ৩০ মিনিট। sendResponse নিজে লিখুন, ভুল URL আর নেই এমন id দিয়ে 404 দুইটা মিলিয়ে দেখুন
Session 2, আগামীকাল (২৯ ডিসেম্বর): 20-5 থেকে 20-8। ভিডিও প্রায় ৫০ মিনিট, Practice প্রায় ১ ঘণ্টা ৩০ মিনিট। Postman Collection Import করে সব Request চালান, তারপর profiles Schema নিজে লিখুন
Session 3, পরশু (৩০ ডিসেম্বর), পরের Module আসার আগে: 20-9 থেকে 20-12। ভিডিও প্রায় ৪৫ মিনিট, Practice আর Task প্রায় ২ ঘণ্টা। todos Schema লিখুন, Task গুলো শেষ করুন
সব মিলিয়ে প্রায় ৭ ঘণ্টার মতো সময় হাতে রাখতে পারেন। দেখুন, Pause করুন, নিজে লিখুন, Run করুন, তারপর সামনে যান।

Resource গুলো: কী, কেন, কখন
১. NexBook - Module 20 (২১ পৃষ্ঠা)

https://drive.google.com/file/d/1UW-bHJvVP5W08bRL3Yl8HWtqK69QILln/view?usp=sharing

কী: ভিডিওর লিখিত সঙ্গী। Video Map, Setup, প্রতিটি ভিডিওর Code আর ব্যাখ্যা, ছয়টি Practice Task
কেন: একটা লাইন দেখার জন্য বারবার ভিডিও টানতে হবে না
কখন: ভিডিওর পাশে খুলে রাখুন, আর প্রতিটি অংশের “নিজে দেখুন” কাজটা করে নিন
২. Interview Lab - Volume 4 (১২০টি প্রশ্ন)

https://drive.google.com/file/d/1BCgASNSp6TyM0e98G2mSPE-cpk78U67x/view?usp=sharing

কী: ১২টি Round, প্রতি ভিডিওর জন্য ১০টি প্রশ্ন, সাথে Mock Interview
কেন: বুঝেছি মনে হওয়া আর গুছিয়ে বলতে পারা এক জিনিস না
কখন: Session 1 এর পর Q001 থেকে Q040, Session 2 এর পর Q041 থেকে Q080, Session 3 এর পর Q081 থেকে Q120
হাতে ১০ মিনিট থাকলে Q022, Q025 আর Q027 দিয়ে শুরু করুন।

৩. Module 20 Finished Code

https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-20-finished

কী: Module শেষে Project যেমন হওয়ার কথা, সাথে README আর Postman Collection
কেন: নিজের Code মিলিয়ে দেখার জন্য
কখন: আগে নিজে লিখুন, আটকে গেলে মিলিয়ে দেখুন। পরের Module শুরু করবেন এখান থেকে
৪. Module 20 Task Finished Code

https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-20-task-finished

কী: ছয়টি Practice Task এর সমাধান, SOLUTIONS.md সহ
কেন: নিজের উত্তর যাচাই করার জন্য
কখন: Task গুলো নিজে চেষ্টা করার পরে
কোন ভিডিওর Code কোথায় পাবেন:

20-1: src/utils/sendResponse.ts
20-2: src/modules/user/user.controller.ts, src/middlewares/validateRequest.ts
20-3: src/app.ts
20-4, 20-5: src/errors/globalErrorHandler.ts, src/app.ts, postman/ Folder
20-7: tsconfig.json আর Import গুলো
20-8, 20-9: src/db/schema/profiles.ts
20-10, 20-11: src/db/schema/todos.ts
20-6, 20-12: Concept বোঝার ভিডিও
শুরু করবেন আপনার Module 19.5 এর Project থেকে। সেটা না থাকলে এখান থেকে নিন: https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-19.5-finished

আপনার Task
বিস্তারিত NexBook এর Page 19-20 আর Repo র Module-20-Practice-Tasks.pdf এ আছে।

Task 1: getAllUsers, getUserById, updateUser আর deleteUser এ নিজে sendResponse বসান
Task 2: z.int().min(0) দিয়ে 25, "25", 25.5, -1, 0 পরীক্ষা করুন। Run করার আগে ফল অনুমান করুন
Task 3: partial আর exactPartial এর পার্থক্য নিজে Test করুন
Task 4: Log বসিয়ে দেখুন validateRequest আর Controller এর কোনটা আগে চলে
Task 5: name এর min(1) বদলে min(2) করুন, বাংলায় Message দিন
Task 6: zod.dev থেকে z.url() খুঁজে ব্যবহার করুন

আটকে গেলে
আগে NexBook আর README দেখুন। তারপরও না হলে কী চেষ্টা করেছেন আর ঠিক কোন জায়গায় কী Error আসছে, সেটা নিয়ে Support Session এ চলে আসুন।

শেষ কথা
কয়েকদিন আগে আমাদের API তে একটা Table নিয়েই কাজ হচ্ছিল। আজ সেই API ভুল হলেও গুছিয়ে উত্তর দিতে শিখছে, আর একের বেশি Table নিয়ে ভাবা শুরু হচ্ছে। Relation প্রথমবারে একটু কঠিন লাগতেই পারে। তখন কাগজে দুইজন User আর কয়েকটা Todo লিখে দেখুন, অনেকটাই পরিষ্কার হয়ে যাবে।

সবার জন্য অনেক অনেক শুভকামনা। Happy Coding!
