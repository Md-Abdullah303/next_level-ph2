# 19-1: Module Introduction

Introduction bole hoise je ai module a amra ki ki sikhbo?

- Golden API rule
- Old concept recap
- Banifit about this module
- Repository somporke janbo
- ZOD somporke janbo
- No try/catch

# 19-2: REST Principles, Status Codes & Postman Setup

Three golden rules about API:

- Rule 1: URL = a noun [/api/users: the cupboard with all user files]
- Rule 2: Method = the verb [Get see, POST create, Patch change, Delete remove]
- Rule 3: ID at the end [/api/users/5: that onw users]

_Bad vs Good_
|Before|REST way|
|:-:|:-:|
|GET /getAllUsers|GET /api/users|
|POST /createUser|POST /api/users|
|GET /getUser?id=5|GET /api/users/5|
|POST /deleteUser/5|DELETE /api/users/5|

PUT

> Replace everything: Send the whole object, the old one is swapped out.

PATCH

> Change only a part: Send just {"age":32}. We use this one.

Six Status codes to know
|Code|Name|At the restaurant|
|:-:|:-:|:-:|
|200|Ok|Food served|
|201|Created|Food served|
|400|Bad Request|Food served|
|404|Not Found|Out of stock|
|409|Conflict|Table already taken|
|500|Server Error|Fire in the kitchen|

# 19-3: Simple First: Users CRUD Inside app.ts

app.ts file এ All Data Get API, Single Data Get API Post Data API create korsi

# 19-4: Migrating Mission 2's pg Code to Drizzle

Make src/modules/users/user.repository.ts --> Done

# 19-5: Separation of Concerns: Route → Controller → Service → Repository

import \* as userRepository from "./user.repository";

ata ke name space import bole.

# 19-6: Controller & Routes: Wiring the User Module

user.controller / user.router create করছে getAllUsers, getUserById, createUser make করছে।
