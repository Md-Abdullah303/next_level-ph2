# 11-1: Database: Data vs Information

DBMS -> Database Management System

What is database?

> A database is a structured collection of related data.

What is Data?

> Facts that can be recorded in the form of ... {(...) => many thing}

What is Information?

> Processed and organized data :
> Information is knowledge, facts, or details about something that help reduce uncertainty or answer a question

# 11-2: Why File System Fail

এখন একটা কথা মাথায় আস্তে পারে যে আমরা তো আমাদের ফাইল এই data রাখতে পারি, তাইলে এই DBMS এর দরকার কি? কারন এখন এই সিস্টেম ব্যাবহার হয় নাই আগে এক সময়ে হইত কিন্তু এখন হয় না, তার কিছু কারনঃ

File system এর কিছু drawbacks

- বিভিন্ন file format এর জন্য বিভিন্ন program use করা লাগবোঃ

  > আমরা যখন কোণও ফাইল এ কোণও ডাঁটা সেভ করতে চাই তখন আমারা বিভিন্ন ভাবে সেটা সেভ করতে পারি, তখন এই বিভিন্ন format ফাইল এর জন্য আবার বিভিন্ন প্রোগ্রাম ব্যাবহার করতে হবে, যা একটা সমসসা।

- Data Redundancy :

  > যখন আমরা ফাইল সিস্টেম এ ডাঁটা সেভ করতাসি তখন Duplicate Data create হইতে পারে, কারন একটা টেবিল এ একটা ডাঁটা আসে, অনুরূপ অন্য টেবিলেও same data আসে।

- Data Inconsistency:

  > যখন ফাইল সিস্টেম এ একটা ডাঁটা ২ যায়গায় থাকে তখন update এর ওই ২ জায়গাতেই same to same update করতে হবে। না হইলেই Data Inconsistency হয়। আবার অনেক ক্ষেত্রে ডাঁটা কেউরে দিয়ে থাকলে তাকেও বলা লাগে যে তুমি এই ডাঁটা পরিবর্তন করে নাও, সে যদি টাইম মতন করে তাইলে তো থিক আসে নাইলে এই খেত্রেও আবার Data Inconsistency হয়।

- No Concurrency Protocol:

  > যখন অনেক মানুষ একসাথে same ফাইলকে update করতে চাই। তখন কি করা হবে? কোন protocol use করা হবে? তাই হইলো Concurrency Protocol যা ফাইল সিস্টেম এ নেই।

- Security Issue:
  > Fine-grained access control issue : আমরা কেউরে আমাদের ফাইল দেখতে দিলে সে সব ডাঁটা এ পরতে পারে আমরা তা কন্ট্রোল করতে পারি না। কিন্তু DBMS এ আমরা তো কন্ট্রোল করতে পারি।

এই সময়েই আমাদের DBMS আসে।
আমরা DBMS কে কোণও ডাঁটা রাখতে দিলে এখন DBMS সিও তার ভেতরে HDD আসে সেখানে ফোল্ডার আকারেই রাখে । কিন্তু ফাইল সিস্টেম এর মতন আমরা Data Redundency, Inconsistency, No Concurrency এই সব জামেলা পহাতে হয় না এই সব DBMS দেখে।যা আমাদের কাজকে অনেক দ্রুত করে ফেলে।

Populer Database:

- Relational/RDBMS => MySQL, PostgreSQL, SQLite, SQL Server
- Document => MongoDB, DynamoDB
- Key-Value => Redis

# 11-3: Types Of Database Models

যখন Databse Models আসা সুরু করে সরাসরি Relational Model আসে নাই , এর বদলি নিম্নে এসেছেঃ

1. Hierarchical
2. Network
3. Relational
4. Document
5. key-Value

- Hierarchical Model ভালই ছিলও কিন্তু এখানে আমরা tree like structure এ draw করতাম, কিন্তু এখানে একটা node multiple parant হতে পারে না। যা একটা বড় সমস্যা যা সমাধান হিসেবে আসে Network Model
- Network Model আগের সমস্যা সমাধান করলেও এরও কিছু সমস্যা ছিলও। ডাঁটা খুজা আনেক কঠিন , schema desing করা জটিল, standard rules ছিলও না। পরে এই সব সমস্যা সমাধান করতে ছলে আসে Relational model .
- Relational Model : এখানে আমরা ডাঁটা গুলো টেবিল আকারে রাখতে পারতাম। যার কারনে ডাঁটা খুজা করা আনেক সজা হইয়া গেসে। আরেক্তা কথা যে আমরা Hierarchical Model এ tree like structure এ relation করতাম কিন্তু এখন আমরা Key দিয়ে ralation করি। এবং এই key দিয়ে আমরা খুব সহজেই ডাঁটা খুজে আনতে পারি, যা আমরা আগে পারতাম না।

# 11-4: The Anatomy Of A Table (Relation)

Some thing that you must remember :

- table = relation = entity
- colume = attribute
  > attribute এর ওপর আমরা সর্ত যোগ করে দিতে পারি। এটাকে Single Domain / Constraint ও বলে
- row = tuple = record
- `Cardinality`: কোণও টেবিল এ মোট record সংখাকে Cardinality বলে।
- `Degree`: কোণও টেবিল এ মোট attribute সংখাকে Degree বলে।
