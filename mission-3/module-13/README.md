# 13-1 Introduction To SQL

what is SQL?

> the language we use to talk with database.(Structure Query Language)

![alt text](image.png)

# 13-2 PgAdmin Basics

![alt text](image-1.png)

# 13-3: Install Beekeeper Studio

![alt text](image-2.png)

# 13-4: Integer & Boolean Data Types

Data types

- Boolean
- Integer
- Date/Time
- Character
- UUID
- Binary, Json, Array & XML

BOOLEAN

> এর value true, false and null হইতে পারি।

INTEGER - এই integer type কেও কিছু ভাগে ভাগ করা হইচে,

|         Data Type         |            Storage             |               Range                |                Use Case                |
| :-----------------------: | :----------------------------: | :--------------------------------: | :------------------------------------: |
|      SMALLINT(int2)       |             2bytes             |          -32,768 +32,767           |   Small numbers (like age, quantity)   |
|       INTEGER(int4)       |             4bytes             |            ~ -2GB +2GB             |    Default choice for whole numbers    |
|       BIGINT(int8)        |             8bytes             | ~ -9 quintillion to +9 quintillion |   Vary large numbers(IDs, counters)    |
|       REAL(float4)        |             4bytes             |    ~ 6 decimal digits precision    | Approximate values (e.g., sensor data) |
| DOUBLE PRECISION (float8) |             8bytes             |    ~15 decimal digits precision    |     Higher precision calculations      |
|      NUMERIC/DECIMAL      |            Variable            |   User-defined precision (exact)   |       mony, finacial calculation       |
|          SERIAL           | 4bytes(auto-increment integer) |         1 to 2,147,483,647         |  Auto-incrementing IDs, primary keys   |

# 13-5: Character, Date & UUID Data Types

### CHARACTER (3 TYPES)

- CHAR
- VARCHAR
- TEXT

CHAR(n)

> PostgreSQL-এ CHAR(n) (যার পূর্ণরূপ CHARACTER(n)) হলো একটি Fixed-length (নির্দিষ্ট দৈর্ঘ্যের) ক্যারেক্টার স্ট্রিং ডেটা টাইপ। এখানে n দ্বারা সর্বোচ্চ কতটি অক্ষর (characters) সংরক্ষণ করা যাবে তার সংখ্যা বোঝানো হয়।<br> যদি আপনি n উল্লেখ না করে শুধু CHAR লেখেন, তবে ডিফল্টভাবে এটি CHAR(1) হিসেবে কাজ করে।

VARCHAR

> এটি এমন একটি স্ট্রিং ডেটা টাইপ যেখানে আপনি সর্বোচ্চ অক্ষরের সংখ্যা (n) নির্ধারণ করে দিতে পারেন। তবে ডেটা যদি n-এর চেয়ে ছোট হয়, তবে এটি শুধু ডেটার আসল দৈর্ঘ্যের জায়গাটুকুই নেয়। <br> সর্বোচ্চ সীমা: n-এর চেয়ে বড় স্ট্রিং ইনসার্ট করার চেষ্টা করলে এরর (error) দেখাবে। তবে অতিরিক্ত অংশটি যদি শুধু স্পেস হয়, তবে PostgreSQL তা নিজে থেকেই কেটে (truncate করে) সেভ করে।<br>n না দিলে: আপনি যদি দৈর্ঘ্য (n) উল্লেখ না করে শুধু VARCHAR লেখেন, তবে এটি কোনো সীমা ছাড়াই যেকোনো দৈর্ঘ্যের স্ট্রিং রাখতে পারে (যা আচরণের দিক থেকে TEXT-এর মতোই)। <br>ব্যবহারক্ষেত্র: যখন ডেটার একটি নির্দিষ্ট সর্বোচ্চ সীমা থাকা প্রয়োজন—যেমন: ইমেইল অ্যাড্রেস (VARCHAR(255)), ইউজারনেম (VARCHAR(50)), বা ফোন নম্বর (VARCHAR(20))।

TEXT

> TEXT হলো PostgreSQL-এর এমন একটি স্ট্রিং ডেটা টাইপ যার কোনো নির্দিষ্ট দৈর্ঘ্যসীমা (n) আগে থেকে দিতে হয় না। এটি যেকোনো দৈর্ঘ্যের (অল্প কয়েক অক্ষর থেকে শুরু করে অনেক বড় প্যারাগ্রাফ বা আর্টিকেল, সর্বোচ্চ প্রায় ১ গিগাবাইট পর্যন্ত) স্ট্রিং সংরক্ষণ করতে পারে। <br>সর্বোচ্চ সীমা: বাস্তবিক অর্থে কোনো লিমিট নেই (PostgreSQL-এ সর্বোচ্চ ফিল্ড সাইজ ~1 GB)।<br> ব্যবহারক্ষেত্র: ব্লগ পোস্ট, প্রোডাক্টের বিবরণ (description), কমেন্ট, ঠিকানা বা যেকোনো লম্বা লেখা যেখানে দৈর্ঘ্য আগে থেকে অনুমান করা কঠিন।

### Date

|  Date Type  |         Example          |
| :---------: | :----------------------: |
|    Date     |       '1980-12-20'       |
|    TIME     |        '14:30:00'        |
|   TIMETZ    |      '14:30:00 +6'       |
|  TIMESTAMP  |   2025-08-29 14:30:00    |
| TIMESTAMPTZ | '2025-08-29 14:30:00 +6' |
|  INTERVAL   |     '3 days 4 hours'     |

### UUID

UUID-> UNIVERSALLY UNIQUE IDENTIFIRE

> UUID (Universally Unique Identifier) হলো একটি ১২৮-বিটের (128-bit) ইউনিক বা অনন্য আইডি, যা ডাটাবেস বা সফটওয়্যার সিস্টেমে কোনো ডেটাকে (যেমন: ইউজার, অর্ডার, ট্রানজ্যাকশন) আলাদাভাবে শনাক্ত করতে ব্যবহৃত হয়।

# 13-6: Create & Drop Databases and Tables

```postgreSQL
-- DATABASE CREATION & DELETION
-- Create a new database
create database school2;


-- Delete (drop) a database completely
drop database school2;


-- TABLE CREATION
-- Create a new Table
create table students2 (
  id serial,
  name varchar(50),
  age int,
  isActive boolean,
  dob date
)


-- TABLE DELETION & CLEARING
-- Delete (drop) the table permanently
drop table students;


-- Drop + recreate if already exists (safe way)
drop table if exists students;


```

# 13-7: Column Constraints

# 13-7: Column Constraints

|    Constraint     |                                             Meaning (অর্থ ও কাজ)                                             |             Example              |
| :---------------: | :----------------------------------------------------------------------------------------------------------: | :------------------------------: |
| **`PRIMARY KEY`** | টেবিলের প্রতিটি রো-কে (row) আলাদাভাবে শনাক্ত করে। এটি সবসময় ইউনিক (Unique) হয় এবং খালি (`NULL`) রাখা যায় না। |     `id SERIAL PRIMARY KEY`      |
|  **`NOT NULL`**   |                   কলামটি খালি (`NULL`) রাখা যাবে না, অবশ্যই কোনো না কোনো ভ্যালু দিতে হবে।                    |   `name VARCHAR(50) NOT NULL`    |
|   **`UNIQUE`**    |               কলামের সব ভ্যালু আলাদা (Unique) হতে হবে; একই ভ্যালু দুইবার ইনসার্ট করা যাবে না।                |   `email VARCHAR(100) UNIQUE`    |
|    **`CHECK`**    |           ডেটা ইনসার্ট করার সময় নির্দিষ্ট কোনো শর্ত (Condition) যাচাই করে। শর্ত না মানলে এরর দেয়।            |   `age INT CHECK (age >= 18)`    |
|   **`DEFAULT`**   |                  ইনসার্ট করার সময় কোনো ভ্যালু না দিলে অটোমেটিক একটি ডিফল্ট ভ্যালু বসে যায়।                   | `is_active BOOLEAN DEFAULT true` |

```postgreSQL

create table students (
  id serial primary key,
  username varchar(20) not null,
  email varchar(100) unique not null,
  age smallint check (age>=18),
  isActive boolean default true
)

```

# 13-8: Multiple Constraints & Inserting Data

```postgreSQL

-- Primary key (unique identifier)
-- Not Null (must have a value)
-- Unique (no duplicate values allowed)
-- Check (condition must be true)
-- Default (auto value if not given)
-- Foreign Key (must exist in another table)

create table students (
  id serial,
  username varchar(20) not null,
  email varchar(100)  not null,
  age smallint check (age>=18),
  isActive boolean default true,
  primary key(id),
  unique(username, email)
)

-- drop table students

  -- SINGLE ROW
INSERT INTO students (username, email, age)
VALUES ('abdullah', 'abdulllah@gmail.com', 23)


-- MULTI ROW
INSERT INTO students (username, email, age)
VALUES ('abdullah', 'abdulllah@gmail.com', 23)
VALUES ('abdullah2', 'abdulllah2@gmail.com', 23)
VALUES ('abdullah3', 'abdulllah3@gmail.com', 23)

-- WITHOUT COLUMN LIST
INSERT INTO students VALUES ('abdullah', 'abdulllah@gmail.com', 23)



```

# (13-9 - 13-10): Methods to Insert Data

```postgreSQL

-- Create a table
create table person (
  id serial primary key,
  username varchar(50) unique,
  email varchar(50) unique,
  age int check (age >= 20),
  isActive boolean default true
)


-- Single-row insert

insert into
  person (id, username, email, age)
values
  (2, 'kamal', 'kamal@gmail.com', 36)

select * from person;


  -- Multi-row insert
insert into
  person (username, email, age)
values
  ('jamal', 'jamal@gmail.com', 25),
  ('tamal', 'tamal@gmail.com', 41),
  ('samal', 'samal@gmail.com', 29);



  -- Without column insert

insert into
  person
values
  (6, 'ridme', 'ridme@gmail.com', 22);

```
