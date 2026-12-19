# 16-1 to 16-3: Practice SQL With Mentor - Part 1

```SQL
-- creating emplooyes and departments table

create table employees (
  employee_id serial primary key,
  employee_name varchar(50),
  department_id int references departments (department_id),
  salary decimal(10,2),
  hire_date date
  );

create table departments (
  department_id serial primary key,
  department_name varchar(50)
);


-- inserting data

-- 1. আগে departments টেবিলে ডেটা ইনসার্ট করুন
INSERT INTO departments (department_name) VALUES
('Human Resources'),
('Engineering'),
('Marketing'),
('Finance');

-- 2. এরপর employees টেবিলে ডেটা ইনসার্ট করুন
INSERT INTO employees (employee_name, department_id, salary, hire_date) VALUES
('John Doe', 1, 55000.00, '2023-01-15'),
('Jane Smith', 2, 75000.00, '2022-06-01'),
('Rahim Ahmed', 2, 82000.50, '2021-11-10'),
('Sara Khan', 3, 60000.00, '2024-02-20'),
('Karim Uddin', 4, 68000.00, '2023-08-05'),
('Lujain Ali', 1, 52000.00, '2025-03-12');


-- 1. inner join to retrieve employee and department information:

select * from employees
inner join departments on employees.department_id = departments.department_id
-- or
select * from employees as e
inner join departments as d on e.department_id = d.department_id
-- or
select * from employees
inner join departments using(department_id)



-- 2. show department name with average salary :


select department_name, round(avg(salary)) from employees
inner join departments using(department_id)
group by department_name



-- 3. count employees in each department :

select department_name, count(*) from employees
inner join departments using(department_id)
group by department_name


-- 4. find the department name with the highest average salary :

select department_name, round(avg(salary)) as avg_salary from employees
inner join departments using(department_id)
group by department_name order by avg_salary desc limit 1


-- 5. Count emplooys hired each year :

select extract(year from hire_date) as hire_year, count(*) from employees
group by hire_year


```

# 16-4: Subquery Basics

```SQL
-- create employees

create table employees (
  id serial primary key,
  name varchar(50),
  department varchar(50),
  salary int
);

insert into employees (name, department, salary) values
('Selimba', 'IT', 60000);


-- find the highest salary

select max(salary) from employees

-- Find which employee gets the highest salary

select * from employees
where salary = (select max(salary) from employees)


-- Find employee who earn than the average salary

select * from employees
where salary > (select avg(salary) from employees)


-- Name of the employee who gets the highest salary in HR department


select * from employees
where salary = (
  select max(salary) from employees
  where department = 'HR'
  ) and department = 'HR'
```

# 16-5: Functions Explained

```SQL

create function emp_count()
returns int
language sql
as
$$
    select count(*) from employees
$$


select emp_count()



create function delete_emp_id(emp_id int)
returns void
language sql
as
$$
  delete from employees where id = emp_id
$$


select delete_emp_id(5)


```

# 16-6 to 16-7: Procedure Example 1

```SQL
-- procedure
create procedure delete_emp_byid (emp_id int) language plpgsql as $$
  begin
  delete from employees where id = emp_id;
  end;
$$

call delete_emp_byid (6)


create procedure increase_low_salary (d_name varchar(50))
language plpgsql as $$
  declare
  avg_salary int;

  begin
      -- first step
      select avg(salary) into avg_salary from employees
      where department = d_name;
      -- second step
      update employees set salary = salary * 1.1
      where department = d_name and salary < avg_salary;
  end;
$$


call increase_low_salary('HR')
```

# 16-8 to 16-9: Trigger Example

```SQL

-- CREATE TRIGGER trigger_name
-- {BEFORE | AFTER | INSTEAD OF} {INSERT | UPDATE | DELETE | TRUNCATE}
-- ON table_name
-- [FOR EACH ROW]
-- EXECUTE FUNCTION function_name();


create function
  delete_emp_id (emp_id int) returns void language sql as $$
  delect from employees where id = emp_id;
$$

create table employee_logs (
  id serial primary key,
  emp_name varchar(50),
  action varchar(25),
  action_time timestamp default now()
)


create trigger save_employee_delete_logs
after delete
on employees
for each row
execute function log_employee_deletion()


create function log_employee_deletion()
returns trigger
language plpgsql
as
$$
  begin
    insert into employee_logs (emp_name, action) values (old.name, 'delete');
  return old;
  end;
$$


select delete_emp_id(1)

```

# 16-10: Indexing Explained

```SQL
create table users (
  id serial primary key,
  user_name varchar(50) not null,
  user_email varchar(50) not null unique,
  age int,
  country varchar(25),
  sign_up_date timestamp default now()
)

-- inserted 600 person data

drop index idx_users_email

EXPLAIN ANALYSE
select * from users where user_email = 'elina.dcruz528@example.com'

create index idx_users_email
on users(user_email)
```
