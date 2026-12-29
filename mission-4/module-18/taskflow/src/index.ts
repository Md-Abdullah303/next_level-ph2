import * as z from "zod";

const name = 23;

const Name = z.string();

Name.parse(name);
console.log(Name.parse(name));
