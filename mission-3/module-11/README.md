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

|     Database Type      |                                                                                                                                                                                                                                                                                                                                        Popular Databases                                                                                                                                                                                                                                                                                                                                        |
| :--------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| **Relational / RDBMS** | <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg" width="22" height="22" align="center"/> MySQL &nbsp;•&nbsp; <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg" width="22" height="22" align="center"/> PostgreSQL &nbsp;•&nbsp; <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/sqlite/sqlite-original.svg" width="22" height="22" align="center"/> SQLite &nbsp;•&nbsp; <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/microsoftsqlserver/microsoftsqlserver-plain.svg" width="22" height="22" align="center"/> SQL Server |
|      **Document**      |                                                                                                                                                                                <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" width="22" height="22" align="center"/> MongoDB &nbsp;•&nbsp; <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/dynamodb/dynamodb-original.svg" width="22" height="22" align="center"/> DynamoDB                                                                                                                                                                                 |
|     **Key-Value**      |                                                                                                                                                                                                                                                                        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg" width="22" height="22" align="center"/> Redis                                                                                                                                                                                                                                                                        |

- Relational/RDBMS => MySQL, PostgreSQL, SQLite, SQL Server
- =>
- =>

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

# (11-5 - 11-8): Keys In Database

Now key is important?

DB এর নির্দিষ্ট কোণও row কে update করার জন্য key খুবই গুরুত্বপূর্ণ।

এখন আমরা কোণও ডাঁটা আনতে গেলে আমাদের একটা uniqe key লাগবে। এখন এটা single field ও হতে পারে multiple field নিয়েও করতে পারি।

What is key : A key in a relational database is a field or a combination of fields that uniquely identifies a record in a table.

For exemple এর জন্য নিচের টেবিলগুলো ব্যাবহার করবঃ

| u_id |   name   |       email       | gender | age |
| :--: | :------: | :---------------: | :----: | :-: |
|  1   |  Arish   |  arish@gmail.com  |  male  | 15  |
|  2   | Nuruddin |  nour@gmail.com   |  male  | 25  |
|  3   |  Payel   | payel24@gmail.com | female | 32  |
|  4   |  Hassan  | hassan@gmail.com  |  male  | 30  |
|  5   |  Payel   |  payel@gmail.com  |  male  | 45  |
|  6   |  Shifa   |  shifa@gmail.com  | female | 65  |

types of key:

- Super key

  > Attribute or set of attributes by which we can identify each row uniquely. কোণও টেবিল থেকে কোণও ডাঁটা আনার জন্য আমাদের একটা unique key দিয়া আনা হয়, এখন এটা আমারা single filed use `{u_id}` করতে পারে বা multiple filed ব্যাবহার করতে পারি `{u_id,name}, {name, email}, {u_id,email}`

- Candidate Key
  > Candidate key = super key whose proper subset is not a super key .<br> Now what is proper subset ?<br> Ans : A={1,2,3} ar proper subset holo ata diya ki ki set make korte parbo like {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}, {} এই সব হইতাসে main সেট এর সাব সেট। কিন্তু এখানে জেই সাব সেট মেইন সেট এর মতন দেখেতে ।<br> যেমনঃ A={1,2,3} => {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}, {} এখানে ১,২,৩ এরও একটা সেট এটা বাদ দিয়া বাকি সব হলও মেইন সেটের proper subset. <br>তাই বলা হয় সব সাব সেট প্রপার সেট না, কিন্তু সব প্রপার সেট = সাব সেট। <br> কোণও key কে ভাংলে আর কোণও সেট পাওয়া যাবে না তখন তাকে Candidate key = minimal super key আবার এই key থেকেই praimary key হিসাবে ব্যাবহার করা হবে।

Note: Proper subset হওয়ার জন্য মেইন সেটের থেকে একটা হলেও মান কম হতে হবে।

- Primary key

  > One key is chosen as the primary key for the table. The primary key is a spacific candidate key thate is selected as the main indentifier for the record in that table. <br> Primary key should be : unique, not null, stable

- Alternate Key

  > Candidate keys which were not chosen as primary key. <br> অর্থাৎ জেই key candidate key theke primary key hoite pare nai take alternate key bole.

- Composite key

  > A composite key is a candidate key that consists of two or more attributes together to uniquely identify a record in a table <br> অর্থাৎ যেই key তে multiple filed থাকে তাকেই Coposite key বলে।

- Simple key

  > A simple key is a candidate key that consists of one attributes to uniquely identify a record in a table <br> অর্থাৎ যেই key তে ১ টি filed থাকে তাকেই simple key বলে।

- Foreign key
  > A foreign key is an attribute in one table that refers to the primary key of another table.অর্থাৎ কোণও টেবিলের Primary key অন্য টেবিলে বসে একটি Relation make করে তখন তাকে Foreign Key বলে।

# 11-9: The Database Design Process, Step By Step

SDLC - Sofware Development Life Cycle

|     Step      |                    Ki korbo                     |
| :-----------: | :---------------------------------------------: |
|    Planing    | Market কোণও Need আসে কিনা, Etc more information |
|   Analysis    |       Competitor, Better Offer, Rish, PRD       |
| System Design |   কি use করবা? Forntend, Backend & Databse এ    |
|   Building    |        now we start to make application         |
|    Testing    |        Subcontinent-এ আনেকেই উপেক্ষা করে        |
|  Deployment   |                   Diploy kora                   |

Core idea to make a Database Schema

|     Step      |                   Ki korbo                    |
| :-----------: | :-------------------------------------------: |
|   Entities    | যেই যেই বিষয়ের জন্য টেবিল make করা লাগতে পারে |
|  Attributes   |    Determining Attributes for each entity     |
| Relationships | Multiple table ar make relationship make kora |
| Many to Many  |    many to many relationship ke avoid kora    |

`Relationship Cardinality`: is the rule that defines how many instances of one entity can be associated with instances of another entity (instance = row)

there are my types of Relationship Cardinality like :

- one to one
- one to many
- many to one
- many to many

`ER Daigram`: an ER daigram is a diagram that shows entities and their attributes and the relationships between them (attribute = column)

For making entity relationship diagram we use https://www.drawio.com
