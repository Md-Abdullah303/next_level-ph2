# 15-1: Handling NULL With COALESCE

```postgreSQl

-- is oparetor

-- select * from students2 where email is  null


  -- coalesce oparetor

-- select coalesce(null, null, 5, 3, 2)

select first_name, age, coalesce(email, 'Not Provided') from students2

```
