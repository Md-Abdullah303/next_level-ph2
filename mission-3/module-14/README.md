# 14-1: ALTER Table & Constraints

Alter key action's:

- Rename table
- Add column
- Drop column
- Rename column
- Modify data type
- Set default value
- Add constraint
- Drop constraint

```postgreSQL

create table employe (
  id serial,
  name varchar(100),
  age int
)

-- Ranaming table name

alter table employe rename to employee;

-- Add a column

alter table employee
add column email varchar(50);

-- Drop a column

alter table employee
drop column email;

-- Renaming a column

alter table employee
rename column name to user_name;

-- Modifying constraint

alter table employee
alter column user_name type varchar(50)

-- Add contraint

alter table employee
alter column email set not null

-- Drop contraint

alter table employee
alter column email drop not null

```

# 14-2: ALTER Default Values & Column Constraints

```postgreSQL
-- set default value

insert into
  employee (user_name, age, email)
values
  ('jamal', 28, 'jamal@gmail.com')

alter table employee
alter column email
set default 'test@gmail.com'



  -- Remove default

alter table employee
alter column email
drop default;



-- add constraint (table-level constraint)

alter table employee
add constraint unique_employee_email unique(email);

alter table employee
add constraint pk_employee_id primary key(id);

-- drop constraint (table-level constraint)

alter table employee
drop constraint unique_employee_email;


```

# 14-3: SELECT Basics: Sorting & Aliases

```postgreSQL

-- Create table
create table students2 (
  student_id serial primary key,
  first_name varchar(50) not null,
  last_name varchar(50) not null,
  age int,
  grade char(2),
  course varchar(50),
  email varchar(100) unique,
  dob date,
  blood_group varchar(5),
  country varchar(50)
);

-- insert data

INSERT INTO students2 (first_name, last_name, age, grade, course, email, dob, blood_group, country)
VALUES
  ('Imran', 'Khan', 21, 'A', 'English', 'imran.khan@example.com', '2005-08-09', 'A+', 'Bangladesh'),
  ('Ayesha', 'Siddiqua', 20, 'A+', 'Computer Science', 'ayesha.s@example.com', '2006-03-14', 'B+', 'Bangladesh'),
  ('Rafiq', 'Islam', 22, 'B+', 'Mathematics', 'rafiq.islam@example.com', '2004-11-22', 'O+', 'Bangladesh'),
  ('Nusrat', 'Jahan', 19, 'A', 'Physics', 'nusrat.j@example.com', '2007-01-05', 'AB+', 'Bangladesh'),
  ('Tanvir', 'Ahmed', 23, 'B', 'Economics', 'tanvir.a@example.com', '2003-07-19', 'O-', 'Bangladesh'),
  ('Mehedi', 'Hasan', 21, 'A-', 'Electrical Eng', 'mehedi.h@example.com', '2005-05-30', 'A+', 'Bangladesh'),
  ('Farhana', 'Yasmin', 20, 'A+', 'Biology', 'farhana.y@example.com', '2006-09-12', 'B-', 'Bangladesh'),
  ('Sakib', 'Mahmud', 22, 'C+', 'History', 'sakib.m@example.com', '2004-02-28', 'O+', 'Bangladesh'),
  ('Tahmina', 'Akter', 21, 'A', 'Chemistry', 'tahmina.a@example.com', '2005-12-03', 'A-', 'Bangladesh'),
  ('Ariful', 'Haque', 24, 'B', 'Business Admin', 'ariful.h@example.com', '2002-06-17', 'B+', 'Bangladesh'),
  ('Sadia', 'Afrin', 19, 'A+', 'Software Eng', 'sadia.a@example.com', '2007-04-21', 'AB-', 'Bangladesh'),
  ('Kamrul', 'Islam', 23, 'B-', 'Geography', 'kamrul.i@example.com', '2003-10-08', 'O+', 'Bangladesh'),
  ('Sumaiya', 'Rahman', 20, 'A', 'Sociology', 'sumaiya.r@example.com', '2006-07-25', 'A+', 'Bangladesh'),
  ('Jahid', 'Hossain', 22, 'B+', 'Civil Eng', 'jahid.h@example.com', '2004-04-11', 'B+', 'Bangladesh'),
  ('Mim', 'Chowdhury', 21, 'A-', 'Psychology', 'mim.c@example.com', '2005-09-02', 'O-', 'Bangladesh'),
  ('Rashed', 'Karim', 20, 'C', 'Philosophy', 'rashed.k@example.com', '2006-01-30', 'AB+', 'Bangladesh'),
  ('Lamia', 'Tabassum', 19, 'A+', 'Biochemistry', 'lamia.t@example.com', '2007-08-14', 'A+', 'Bangladesh'),
  ('Naim', 'Uddin', 22, 'B', 'Finance', 'naim.u@example.com', '2004-12-27', 'B+', 'Bangladesh'),
  ('Riya', 'Sultana', 21, 'A', 'Marketing', 'riya.s@example.com', '2005-03-06', 'O+', 'Bangladesh'),
  ('Ashik', 'Miah', 23, 'B+', 'Data Science', 'ashik.m@example.com', '2003-05-15', 'A-', 'Bangladesh');


-- using select

select * from students2;
select first_name, age from students2;


-- column alias

select first_name as "First Name", age as user_age from students2;


-- sorting
select first_name, blood_group, country, age from students2
order by age asc

```

# (14-4 to 14-5): Filtering With AND & OR

```postgreSQL

-- Distinct

select distinct country from students2


-- Filtering
-- = Operator
-- Select students from the USA

select first_name, age, course, country from students2
where country = 'USA'

-- Select students with 'A' grade in Physics

select * from students2
where grade = 'A' and course = 'Physics'


-- Select students with a specific blood group ('A+')

select first_name, age, country, blood_group from students2
where blood_group = 'A+'

-- OR Operator
-- Select students from the USA or from Australia
select * from students2
where country = 'Nepal' or country = 'Bangladesh'

-- Select students with a grade of 'A' or 'B' in Math or Physics
select first_name, course, grade, country from students2
where (grade = 'A' or grade = 'B') and (course = 'Mathematics' or course = 'Physics')


-- And operator
-- select students from the UK  the age is 20


select first_name, course, age, grade, country from students2
where country = 'UK' and age = 21

-- select students from the UK or from Bangladesh and  the age is 20

select first_name, course, age, grade, country from students2
where (country = 'UK' or country = 'Bangladesh') and age = 20

```

# 14-6: Comparison, BETWEEN & IN

```postgreSQL
-- comparison operators (==, ===, !==, <, >)
-- select student older then 20

select * from students2
where age = 20


select first_name, country from students2
where country <> 'Bangladesh'

-- select students whose age is between 20 and 22

select * from students2
where age between 20 and 22;

-- select students from Bangladesh, India or Nepal

select * from students2
where country = 'Bangladesh' or country = 'India' or country = 'Nepal'

---- short versioin

select * from students2
where country in ('Bangladesh', 'UK', 'India')


-- select students enrolled in 'Physics', 'Mathematics', or 'Biology'

select student_id as "id", first_name as "Frist Name", age, country, course from students2
where course in ('Physics', 'Mathematics', 'Biology')
```

# 14-7: LIKE Vs ILIKE

```postgreSQL

-- select students whose first name starts with 'A'.

select * from students2
where email like 'a%'

select * from students2
where email Ilike 'A%'


-- select students whose last name ends with 'n'.

select * from students2
where last_name like '%n'

```

# 14-8 to 14-9: NOT & Scalar Functions

```postgreSQL

-- NOT

-- Select students who are not from Bangladesh
-- Select students whose greade is not 'A'


select first_name, course, age,dob, country from students2
where not country = 'Bangladesh'


select first_name, grade, age,dob, country from students2
where not grade = 'A'


-----------------------------------------------------


-- Scaler function
-- upper, lower, concat, length


-- Aggregate functions
-- avg, max, min, sum, count


select upper(first_name) as first_name_in_upper, first_name, age, country from students2

select lower(first_name) as first_name_in_lower, first_name, age, country from students2

select concat(first_name, last_name) as full_name_in_concat, first_name, age, country from students2

select length(first_name), first_name from students2

---- aggregate

select avg(age) from students2

select sum(age) from students2

select count(age) from students2

select min(age) from students2

select max(age) from students2

select count(age), sum(age), avg(age), min(age), max(age) from students2

```

# 14-10: Practice Task

হ্যালো ডেভেলপারস,

আপনাদের জন্য মডিউল ১২, ১৩ এবং ১৪ এর উপর ভিত্তি করে Practice Task চলে আসল । ঠাণ্ডা মাথায় প্র্যাকটিস করে ফেল!

Practice Link:

`https://github.com/Apollo-Level2-Web-Dev/postgreSQL_query_task`
