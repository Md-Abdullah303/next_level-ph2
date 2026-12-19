# 15-1: Handling NULL With COALESCE

```postgreSQl

-- is oparetor

-- select * from students2 where email is  null


  -- coalesce oparetor

-- select coalesce(null, null, 5, 3, 2)

select first_name, age, coalesce(email, 'Not Provided') from students2

```

# 15-2: LIMIT, OFFSET Pagination

```postgreSQL

-- pagination

-- limit, offset

select * from students2 limit 5

select first_name, last_name, age, country from students2 limit 10


select * from students2 limit 5 offset 5 * 0 -- 1st page
select * from students2 limit 5 offset 5 * 1 -- 2nd page
select * from students2 limit 5 offset 5 * 2 -- 3rd page
select * from students2 limit 5 offset 5 * 3 -- 4th page

```

# 15-3 to 15-4: Updating Data and Deleting Data

```postgreSQL

-- UPDATE
select
  *
from
  students2


update students2
set
  first_name = 'Ariful',
  age = 25
where
  student_id = 1

update students2
set
  grade = 'C'
where student_id = 1 or student_id = 2


-- DELETE

delete from students2 where age > 20

delete from students2 where age > 20 and grade = 'B+'

delete form students2 where country = 'UK' and age > 40 and grade = 'C'


```

# 15-5 to 15-6: GROUP BY Explained

```postgreSQL

select
  *
from
  students2
select
  country,
  avg(age),
  sum(age)
from
  students2
group by
  country
  -- Count studnets by country
select
  country,
  count(*)
from
  students2
group by
  country
  -- Count studnets by grade
select
  grade,
  count(*)
from
  students2
group by
  grade
  -------------------------------
  -- courses with more then 1 students
select
  course,
  count(*)
from
  students2
group by
  course
having count(*) > 1


-- countries where average student age is greter then 21
select country, avg(age) from students2
group by country
having avg(age) > 21


```

# 15-7: Foreign Key Explained

# 🔑 Foreign Key (ফরেইন কী) — সহজ ব্যাখ্যা

> **এক লাইনে মনে রাখার উপায়:**\
> এক টেবিলের **Primary Key** যখন অন্য টেবিলের সাথে সম্পর্ক (Relationship) গড়তে ব্যবহৃত হয়, তখন সেই অন্য টেবিলে তাকে **Foreign Key** বলে।

---

## 🤔 আসল কনসেপ্টটা কী? (Real-life Example)

ধরি, আমাদের দুটি টেবিল আছে: `Users` (কাস্টমার) এবং `Orders` (অর্ডার)।

### ১. `Users` টেবিল (Parent Table)

এখানে `user_id` হলো **Primary Key** (প্রতিটি ইউজারের ইউনিক আইডি)।

| user_id (PK) | name  | email          |
| :----------- | :---- | :------------- |
| 1            | Rahim | rahim@mail.com |
| 2            | Karim | karim@mail.com |

### ২. `Orders` টেবিল (Child Table)

এখানে আমরা জানতে চাই কোন অর্ডারটি কে করেছে। তাই `Users` টেবিলের `user_id` এখানে নিয়ে আসা হয়েছে। **এখানে `user_id` হলো Foreign Key।**

| order_id (PK) | product  | user_id (FK) |
| :------------ | :------- | :----------- |
| 101           | Laptop   | 1            |
| 102           | Mouse    | 1            |
| 103           | Keyboard | 2            |

👉 **ফলাফল:** Order 101 এবং 102 করেছে **Rahim** (`user_id = 1`), আর 103 করেছে **Karim** (`user_id = 2`)।

---

## 🛡️ কেন Foreign Key ব্যবহার করি?

1. **ডেটার সঠিকতা (Data Integrity):** এমন কোনো `user_id` দিয়ে অর্ডার করা যাবে না, যে ইউজার `Users` টেবিলে নেই (যেমন: `user_id = 99`)।
2. **ডুপ্লিকেট ডেটা কমানো:** `Orders` টেবিলে বারবার ইউজারের নাম, ইমেইল, ফোন নম্বর লেখার দরকার নেই; শুধু `user_id` রাখলেই চলে।
3. **টেবিলের সম্পর্ক তৈরি:** দুটি টেবিলের মধ্যে **One-to-One**, **One-to-Many**, বা **Many-to-Many** রিলেশনশিপ তৈরি করা যায়।

---

## 💻 SQL উদাহরণ (কোড)

```sql
-- ১. Parent টেবিল
CREATE TABLE Users (
    user_id INT PRIMARY KEY,
    name VARCHAR(100)
);

-- ২. Child টেবিল (Foreign Key সহ)
CREATE TABLE Orders (
    order_id INT PRIMARY KEY,
    product VARCHAR(100),
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);
```

---

## ⚡ মনে রাখার মতো ২টি গুরুত্বপূর্ণ রুল (`ON DELETE`)

যখন `Users` টেবিল থেকে কোনো ইউজারকে ডিলিট করা হবে, তখন `Orders` টেবিলে তার অর্ডারের কী হবে?

- **`ON DELETE CASCADE`:** ইউজার ডিলিট হলে তার সব অর্ডারও অটোমেটিক ডিলিট হয়ে যাবে।
- **`ON DELETE SET NULL`:** ইউজার ডিলিট হলে তার অর্ডারগুলো থাকবে, শুধু `user_id`-এর জায়গায় `NULL` বসে যাবে।

---

## 📌 কুইক রিক্যাপ (Quick Recap)

| বিষয়                 | Primary Key (PK)                       | Foreign Key (FK)                            |
| :------------------- | :------------------------------------- | :------------------------------------------ |
| **কাজ**              | নিজ টেবিলের প্রতিটি রো ইউনিকভাবে চেনায় | অন্য টেবিলের সাথে লিংক তৈরি করে             |
| **ডুপ্লিকেট ভ্যালু** | এলাউ করে না (Unique)                   | এলাউ করে (একজন ইউজার অনেক অর্ডার করতে পারে) |
| **NULL ভ্যালু**      | হতে পারে না                            | হতে পারে                                    |

# 15-8: Adding Foreign Key Constraint

SQL-এ Foreign Key Constraint যোগ করার ২টি সহজ উপায় আছে:

১. নতুন টেবিল তৈরির সময় (CREATE TABLE)

টেবিল বানানোর সময়ই কলামের সাথে কানেকশন সেট করে দেওয়া যায়।

```SQL
CREATE TABLE posts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255),
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

২. আগে থেকে থাকা টেবিলে (ALTER TABLE)

টেবিল আগে থেকেই তৈরি থাকলে ALTER TABLE ব্যবহার করে পরে যোগ করা যায়।

```SQL
ALTER TABLE posts
ADD CONSTRAINT fk_user_post
FOREIGN KEY (user_id) REFERENCES users(id);
```

(এখানে fk_user_post হলো কনস্ট্রেইন্টটির একটি নাম, যেটা পরে ডিলিট বা এডিট করতে কাজে লাগে।)

বোনাস (Deletion Rule):
Foreign Key যোগ করার সময় এক লাইনে এটাও বলে দিতে পারেন যে, users টেবিল থেকে কোনো ইউজার ডিলিট হলে তার পোস্টগুলোর কী হবে:

ON DELETE CASCADE: ইউজার ডিলিট হলে তার সব পোস্টও অটোমেটিক ডিলিট হয়ে যাবে।
ON DELETE SET NULL: ইউজার ডিলিট হলে পোস্ট থাকবে, শুধু user_id টা NULL হয়ে যাবে।

উদাহরণ:

```SQL
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
```

মনে রাখার টিপস:

FOREIGN KEY (user_id) = এই টেবিলের কলাম।
REFERENCES users(id) = অন্য টেবিলের (প্যারেন্ট) কলাম।

# 15-9: Understanding Inner Join

```SQL
-- User table

create table users (
  id serial primary key,
  username varchar(25) not null,
)

create table posts (
  id serial primary key,
  title text not null,
  user_id int references users(id)
)


insert into users (username) values
('Aksas'),
('Batas'),
('Bristy'),
('Moyna'),
('Sopna');


INSERT INTO posts (title, user_id) VALUES
('There are very sunny today. ☀️', 2),
('Learning Foreign Keys in SQL! 🚀', 1),
('Coffee time is the best time. ☕', 2),
('Just finished a great book. 📚', 5),
('Enjoying the rainy evening. 🌧️', 4);


-- Retrive all posts title with their username

select title, username from posts
join users on posts.user_id = users.id
--//
select * from posts
join users on posts.user_id = users.id
--//
select p.id as post_id, title, username from posts as p
join users as u on p.user_id = u.id
```

# 15-10: Left Join Made Easy

(যেই table এর কথা আগে বলে হবে তাকে Primary table/Left table বলে)

Inner Join

> কাজ: দুটি টেবিলের মধ্যে শুধু কমন / মিল থাকা ডেটাগুলো একসাথে দেখায়।

```SQL
select p.id as post_id, title, username from posts as p
join users as u on p.user_id = u.id
```

LEFT JOIN (বা LEFT OUTER JOIN)

> কাজ: বাম পাশের (Primary/Left) টেবিলের সব ডেটা দেখাবে, আর ডান পাশের টেবিল থেকে শুধু মিল থাকা ডেটাগুলো আনবে।<br>সহজ কথায়: যেই পোস্টের ইউজার ডিলিট হয়ে গেছে বা নেই (NULL), সেই পোস্টটাও দেখাবে—শুধু username এর জায়গায় NULL আসবে।

```SQL
select p.id as post_id, title, username from posts as p
left join users as u on p.user_id = u.id;
```

RIGHT JOIN (বা RIGHT OUTER JOIN)

> কাজ: ডান পাশের (Right) টেবিলের সব ডেটা দেখাবে, আর বাম পাশের টেবিল থেকে শুধু মিল থাকা ডেটাগুলো আনবে।<br>সহজ কথায়: users টেবিলের সব ইউজারকে দেখাবে—যারা কোনো পোস্ট করেনি তাদের ক্ষেত্রে post_id এবং title এর জায়গায় NULL আসবে।

```SQL
select p.id as post_id, title, username from posts as p
right join users as u on p.user_id = u.id;
```

FULL JOIN (বা FULL OUTER JOIN)

> কাজ: দুটি টেবিলেরই সব ডেটা দেখাবে (মিল থাকুক বা না থাকুক)।<br>সহজ কথায়: সব পোস্ট এবং সব ইউজার একসাথে আসবে। যেখানে মিল নেই, সেখানে ফাঁকা জায়গায় NULL বসবে।

```SQL
select p.id as post_id, title, username from posts as p
full join users as u on p.user_id = u.id;
```

# 15-12: All Joins Overview (Cross & Natural Too)

```SQL
create table employee (
  emp_id int,
  emp_name varchar(50),
  dapt_id int
)

create table departments (
  dept_id int,
  dept_name varchar(50)
)


-- Inserting sample data
insert into employee values (1,'John Doe', 101)
insert into employee values (2,'Jane smith', 102)


insert into departments values (101,'Human Resources')
insert into departments values (101, 'Marketing')

select * from employee;

----

-- cross join

select * from employee
cross join departments


-- natural join
select * from employee
natural join departments
```

# 15-13: Practice Task

Practice Task: `https://github.com/Apollo-Level2-Web-Dev/PostgreSQL-b7-module15-practice-tasks`
