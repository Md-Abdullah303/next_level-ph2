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
