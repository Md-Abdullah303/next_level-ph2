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
