আসসালামু আলাইকুম সবাইকে!

আজকে দেওয়া হলো Mission 4 এর Module 19.5: Updating and Deleting Users with Drizzle, Debugging Express and Validating Requests with Zod। মোট ১১টি ভিডিও, প্রায় ২ ঘণ্টা ২০ মিনিট।

Module 19 এ Users এর Create আর Read করেছিলাম। বাকি ছিল Update, Delete আর ভুল Data আটকানো। এই Module এ সেই কাজগুলোই করা হয়েছে। ভিডিওর নম্বর এখানে আবার 19.5-1 থেকে শুরু।

আপনাদের Feedback আমরা পড়েছি
Module 18 আর 19 দেখে আপনারা অনেকেই Feedback Form পূরণ করেছেন। সময় নিয়ে সৎভাবে জানানোর জন্য সবাইকে অনেক ধন্যবাদ।

সব মিলিয়ে দেখা যাচ্ছে, প্রায় ৬৭% চেয়েছেন এখনকার পদ্ধতিতেই এগোতে, অর্থাৎ Slide এ Concept, তারপর Code লেখা দেখানো, তারপর পুরো Code বুঝিয়ে বলা।

তাই আমরা এখনকার পদ্ধতিতেই এগোচ্ছি। কারণটাও একটু বলি। শুধু Code লিখতে পারলেই হচ্ছে না, কেন লিখলেন সেটাও বুঝিয়ে বলতে পারতে হবে। AI অনেক Code লিখে দিতে পারে, কিন্তু Interview তে ব্যাখ্যাটা আপনাকেই দিতে হবে। অনেকে জানিয়েছেন এই “কেন” বোঝানোটা, সাথে NexBook আর Interview Lab, তাদের কাজে লাগছে। আপনাদের এই কথাগুলো আমাদেরও অনেক সাহস দিয়েছে।

যারা Hands-on চেয়েছেন, আপনাদের কথাও আমরা পড়েছি। একজন লিখেছেন, কাজ করতে করতে Error আসা আর সেটা ঠিক করা দেখলে শেখা বেশি হয়। এই Module এ এমন দুটো জায়গা পাবেন: 19.5-3 এ Debugger দিয়ে Bug ধরা, আর 19.5-10 এ TypeScript এর Error থেকে Code ঠিক করা। সাথে প্রতিটি Code অংশে ভিডিও Pause করে নিজে লিখবেন, Run করবেন। Hands-on এর আসল লাভটা সেখানেই।

ভিডিও লম্বা লাগার কথাও অনেকে বলেছেন। এই Module টাও ছোট না, তাই নিচে ৩ দিনের একটা Study Plan দিয়ে দিয়েছি।

যারা এখনো Feedback দেননি, Module 18 আর 19 দেখে আপনারাও চাইলে জানাতে পারেন। Form টা Module 19 এর Text Instruction এ দেওয়া আছে, এখানেও দিয়ে দিলাম: https://forms.gle/ZjALvPjXuuY3p4Pm7

যেটা সত্যিই মনে হচ্ছে সেটাই লিখবেন। আপনাদের প্রতিটি মতামত সামনের Module গুলো আরও ভালো করতে আমাদের সাহায্য করবে।

একটা ছোট প্রশ্ন দিয়ে শুরু করি
আপনার API তে কেউ যদি {"name": " ", "age": -5, "email": "abc"} পাঠায়, কী হবে? Module 19 এর Code এ উত্তর হচ্ছে 201 Created। ফাঁকা নাম আর মাইনাস বয়স সোজা Database এ চলে যাবে। TypeScript থাকার পরও! কারণ TypeScript বাইরে থেকে আসা Request কে Run হওয়ার সময় আটকাতে পারে না। এই Module শেষে এই Request পাবে 400, আর কোন Field এ কী ভুল সেটাও বলে দিবে।

এই Module এ কী শিখবেন
Drizzle দিয়ে update আর delete, returning() দিয়ে বদলানো Row ফেরত নেওয়া। আর where বাদ পড়লে কেন বিপদ
নিজের Email আবার দিলে Update আটকাবে না, অন্যের Email দিলে 409, User না থাকলে 404
PATCH আর DELETE এর Controller, Route আর Postman এ Test
Postman এ 404 ঠিক আসছে, কিন্তু Terminal এ Cannot set headers after they are sent কেন? VS Code এর Debugger দিয়ে Breakpoint, Variables আর Step Over করে কারণটা বের করা
Zod এর schema, parse, safeParse, Issue পড়া, trim আর toLowerCase
User এর Schema, z.flattenError দিয়ে Field ধরে Error Message, আর z.infer দিয়ে Type
validateRequest Middleware, অর্থাৎ Validation একবার লিখে যে Route এ লাগবে সেখানে এক লাইনে বসানো
PATCH এর Validation: partial আর exactPartial এর পার্থক্য, আর খালি Body আটকাতে refine

নতুন জিনিসগুলোর ক্ষেত্রে আগে Documentation এ কোথায় আছে সেটা দেখানো হয়েছে। Zod প্রথমে Console এ চালিয়ে দেখানো হয়েছে, তারপর API তে বসানো হয়েছে।

কেন এটা গুরুত্বপূর্ণ
User যা পাঠাবে তা সবসময় ঠিক থাকবে, এটা ধরে নেওয়া যায় না। Real Project এ বাইরে থেকে আসা Data ব্যবহার করার আগে এই পাহারাটা লাগে। Interview তে “TypeScript থাকলে Zod কেন লাগবে?” খুব স্বাভাবিক একটা প্রশ্ন। এই ভিডিওগুলো শেষে উত্তরটা নিজের ভাষায়, উদাহরণ দিয়ে বলতে পারা চাই। আর “Bug আসলে কীভাবে খুঁজবেন?” প্রশ্নে শুধু console.log না বলে Breakpoint আর Step Over দিয়ে Debug করার কথা বলতে পারবেন।

সামনে কোথায় কাজে লাগবে
সামনে Project এ যত নতুন API আসবে, সেখানে একই Layer আর এই validateRequest কাজে লাগবে।

একটা কথা জেনে রাখুন। ভিডিওর শুরুর Slide এ আর আগের Text Instruction এ Error Handling এর কথা ছিল। sendResponse, Global Error Handler আর Not Found এর কাজগুলো এই Module এ দেখানো হয়নি। ইচ্ছে ছিল, কিন্তু Module এমনিতেই অনেক লম্বা হয়ে গিয়েছে। এগুলো আমরা পরের Module এ করব ইনশাআল্লাহ।

কোন ভিডিও আগে, কোনটা পরে
কোনো ভিডিও বাদ দিবেন না। তবে সব ভিডিওর গুরুত্ব সমান না, তাই সময় কম থাকলে কোনটা আগে দেখবেন সেটা আলাদা করে দিলাম।

সবচেয়ে গুরুত্বপূর্ণ: আগে দেখবেন
19.5-1 Update and Delete with Drizzle (১৪ মিনিট): Email টা কার, Service সেটা কীভাবে ঠিক করছে খেয়াল করুন। আর Update করার সময় আবার Check কেন করা হলো সেটাও (Race Condition)
19.5-2 PATCH and DELETE Controllers (১২ মিনিট): কোন কারণে 404 আর কোন কারণে 409
19.5-4 Getting Started with Zod (১৩ মিনিট): Zod এর ভিত্তি
19.5-5 parse vs safeParse (২০ মিনিট): সবচেয়ে বড় ভিডিও। Playground এ নিজে ভুল Input দিয়ে দেখুন
19.5-6 Building a User Schema (১২ মিনিট): তিনটি Field এর নিয়ম একসাথে
19.5-7 From Zod Issues to HTTP 400 (১২ মিনিট): User কে কতটুকু Error দেখাবেন, আর কোনটা দেখাবেন না
19.5-8 Custom Messages and z.infer (১২ মিনিট): Schema থেকেই TypeScript Type। আর খেয়াল রাখবেন, Zod 4 এ Custom Message দিতে error লেখা হয়, Zod 3 এ ছিল message
19.5-9 validateRequest Middleware (১৫ মিনিট): একটা Function থেকে আরেকটা Middleware কীভাবে বের হচ্ছে, না বুঝে সামনে যাবেন না

পরে দেখলেও হবে: তবে পরের Module এর আগে
19.5-3 Debugging Express in VS Code (১২ মিনিট): অবশ্যই নিজে Debugger চালাবেন। সারাজীবন কাজে লাগবে। শেষে Breakpoint তুলে দিতে ভুলবেন না, না হলে পরের Request সেখানে আটকে থাকবে। এটা Project এ নতুন Feature যোগ করে না, তাই পরে দেখা যাবে। তবে পরে দেখলে 19.5-2 এর শেষে বোঝানোর জন্য সরানো return টা আগেই বসিয়ে নিবেন
19.5-10 exactPartial and refine (১৮ মিনিট): সূক্ষ্ম জায়গা। {}, {"age": 0} আর { age: undefined } তিনটার ফল আলাদা করে বুঝুন। POST এর Validation বোঝার পরে দেখলেও হবে, তবে মনে রাখবেন, এটা না করলে PATCH এ Validation থাকবে না
19.5-11 Wrap-Up and Practice (১ মিনিট): আপনার Task। এই ভিডিওতে Screen এ sendResponse এর Slide দেখা যাবে, সেটা পরের Module এ করা হবে। ১ মিনিটের ভিডিও, যেকোনো সময় দেখতে পারেন

৩ দিনের Study Plan
এটা শুধু একটা Structure। সবাইকে ঠিক এভাবেই করতে হবে, এমন না। আপনার সময় আর সুবিধা অনুযায়ী সাজিয়ে নিবেন। সময়ের হিসাবগুলোও আনুমানিক।

Session 1, আজ (২৬ ডিসেম্বর): 19.5-1 থেকে 19.5-3। ভিডিও প্রায় ৪০ মিনিট, Practice প্রায় ১ ঘণ্টা, মোট প্রায় ২ ঘণ্টা। Update আর Delete নিজে লিখে Postman এ 200, 404 আর 409 Test করুন
Session 2, আগামীকাল (২৭ ডিসেম্বর): 19.5-4 থেকে 19.5-7। ভিডিও প্রায় ১ ঘণ্টা, Practice প্রায় ২ ঘণ্টা, মোট প্রায় ৩ ঘণ্টা। Playground এ parse আর safeParse চালান, তারপর User Schema আর Book Schema নিজে বানান
Session 3, পরশু (২৮ ডিসেম্বর), পরের Module আসার আগে: 19.5-8 থেকে 19.5-11। ভিডিও প্রায় ৪৫ মিনিট, Practice আর Task প্রায় ২ ঘণ্টা, মোট প্রায় ৩ ঘণ্টা। POST আর PATCH এ ভুল Data পাঠিয়ে 400 আসে কিনা দেখুন, বাকি Task শেষ করুন

সব মিলিয়ে প্রায় ৮ ঘণ্টার মতো সময় হাতে রাখতে পারেন। দেখুন, Pause করুন, নিজে লিখুন, Run করুন, তারপর সামনে যান। একবারে সব শেষ করার চাপ নিবেন না। কোনোদিন সময় কম থাকলে আগে সবচেয়ে গুরুত্বপূর্ণ ভিডিওগুলো শেষ করুন।

Resource গুলো: কী, কেন, কখন
১. NexBook - Module 19.5
https://drive.google.com/file/d/1z86BgsGQMv6VGKwptG43-4jhvCSCxC5X/view?usp=sharing

কী: ভিডিওর লিখিত সঙ্গী। Video Map, Setup, প্রতিটি অংশের Code আর ব্যাখ্যা, Postman Lab আর Documentation এর Link
কেন: একটা লাইন দেখার জন্য বারবার ভিডিও টানতে হবে না
কখন: ভিডিওর পাশে খুলে রাখুন। শেষে Page 18 এর Postman Test গুলো চালান, আর Send করার আগে Status Code টা নিজে বলুন

২. Interview Lab - Volume 3
https://drive.google.com/file/d/1Xw3GIjDfV6JcH89CRLWl8q4Gpwyu8Yp0/view?usp=sharing

কী: ১০টি Round এ ১০০টি প্রশ্ন, ১২ মিনিটের Mock Interview আর AI কে Interviewer বানানোর Prompt
কেন: বুঝেছি মনে হওয়া আর গুছিয়ে বলতে পারা এক জিনিস না
কখন: Session 1 এর পর Q001 থেকে Q040, Session 2 এর পর Q041 থেকে Q070, Session 3 এর পর Q071 থেকে Q100

হাতে ১০ মিনিট থাকলে Q032, Q038 আর Q039 দিয়ে শুরু করুন।

৩. GitHub Codebase
https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-19.5-finished

কী: Module শেষে Project যেমন হওয়ার কথা, সাথে Postman Collection, README আর Zod Playground
কেন: নিজের Code মিলিয়ে দেখার জন্য
কখন: আগে নিজে লিখুন, আটকে গেলে মিলিয়ে দেখুন

কোন ভিডিওর Code কোথায় পাবেন:

19.5-1: user.repository.ts, user.service.ts
19.5-2, 19.5-3: user.controller.ts, user.routes.ts
19.5-4, 19.5-5: src/playground/zod.ts
19.5-6: user.validation.ts
19.5-7: src/playground/zod.ts, user.controller.ts (Controller এর এই Check টা সাময়িক। 19.5-9 এ Middleware এ চলে যায়, তাই Repo র Controller এ পাবেন না)
19.5-8: user.validation.ts, user.service.ts
19.5-9: src/middlewares/validateRequest.ts, user.routes.ts
19.5-10: user.validation.ts, user.service.ts

শুরু করবেন আপনার Module 19 এর Project থেকে। সেটা না থাকলে এখান থেকে নিন: https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-19-part-1

নিজের Project এ আগে Zod Install করে নিবেন: bun add zod। Playground চালাতে: bun x tsx src/playground/zod.ts (এটার জন্য Database লাগে না)।

আপনার Task
১. Zod Basics আর Zod API পড়ুন

২. Code না দেখে একটা Book Schema বানান: title ফাঁকা হতে পারবে না, pages অন্তত ১ এমন পূর্ণ সংখ্যা। শুধু title Update করা যাবে, কিন্তু খালি Update চলবে না

৩. Delete এর Service আর Controller নিজে লিখুন। চাইলে Service এ আগে User আছে কিনা সেই Check টাও যোগ করে দেখুন

৪. এই Module এ যা যা Code করা হয়েছে, নিজে হাতে আরেকবার করুন

আরও পড়তে পারেন: Drizzle Update, Drizzle Delete, Express Middleware, VS Code Debugging, Zod Error Formatting

ভাবার মতো একটা প্রশ্ন: যে User নেই, তার জন্য কেউ খালি PATCH পাঠালে 404 আসবে নাকি 400? কেন?

আটকে গেলে
আগে NexBook আর README দেখুন। তারপরও না হলে কী চেষ্টা করেছেন আর ঠিক কোন জায়গায় কী Error আসছে, সেটা নিয়ে Support Session এ চলে আসুন।

শেষ কথা
কিছুদিন আগেও আপনি হয়তো ভাবতেন API মানে Data নেওয়া আর পাঠানো। আজ আপনার API ভুল Data কে দরজা থেকেই ফিরিয়ে দিতে শিখছে। কঠিন লাগলে থেমে যাবেন না, জায়গাটা আরেকবার দেখুন, নিজে লিখুন। আপনারা যে সময় আর চেষ্টা দিচ্ছেন, সেটা বৃথা যাবে না ইনশাআল্লাহ।

সবার জন্য অনেক অনেক শুভকামনা। Happy Coding!
