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
