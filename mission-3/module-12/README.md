# 12-1: Data Anomalies $ Their Types In DBMS

Anomalies:

> Anomalies এর শাব্দিক অর্থ হচ্ছে অসজ্ঞতি।<br> Anomalies in databases refer to inconsistencies ro unexpected issues that cna occur during data manipulation or retrieval.<br> Database data update & insert করতে গেলে যদি কোণও Inconsistency make হয় তখন তাকে Anomalies বলে।

Type of Anomalies :

- Update anomalies
  > যখন টেবিলে অনেক data duplicate আসে তখন আমরা তা দেখলেই বুজতে পারি যে এই টেবিলে anomalies আসে। আর এই টেবিলে ওই কোণও সমস্যা অওালা ডাটাকে update করতে গেলে অনেক সমস্যা হবে।
- Delete anomalies

  > কোণও ডাঁটা কেটে দিলে তার সাথে অন্য কোণও ডাটাও কেটে জাও তাকে Delete anomalies বলে।

- Insert anomalies
  > টেবিলের কোণও attribute এ কোণও ডাঁটা না থাকেল তাইলে তো হবে না। তাই থিক ভাবে ডাঁটা না নিলে এটাকে Insert anomalies বলা হয়ে থাকে।

# 12-2: Normalization & Functional Dependency

what is Normalization?

> যেই step মেনে কোণও database এর anomalies দূর করা হয় তাকেই Normalization বলে।

Normalization কিভাবে কাজ করে? এটা বুজার জন্য ২ টা জিনিস বুজতে হবেঃ
১। Functional Dependency

> Functional dependency is simple terms means that the value of one attribute (or set of attributes) uniquely determines the value of another attribute's in a table.<br> Functional dependency exists if for each value of X there is only one corresponding value of Y. (X-এর প্রত্যেকটা value --> Y-এর value একটাই)

# 12-3: 1F Explained: First Normal Form WithAn Easy Example

Normal Forms : set of rules applied to our database to reduce redundancy and avoid anomalies in data by organizing it properly

Normal Form কে ৪ ভাগে ভাগ করা যায় ঃ ONF, 1NF, 2NF, 3NF

- ONF

  > NF যদি 1NF না থাকে তাইলে সেটা 0NF এর ভেতর থাকে তখন তাকে সরাসরি 1NF নিয়ে জেতে হয়।

- 1NF: If any table follows this rule is called 1NF

> Atomic values : Table attribute do't by multiple value like : {house 23/A, Bashundhara, Dhaka} <br> Unique Column Names : table ar column নামে duplicate হইতে পারবে না। <br> Positional Dependency of Data : টেবিল এ কোণও ডাঁটা নিছের থেকে ওপরে নিলে টেবিল এর mining বা টেবিল এর row এর mining change হওয়া যাবে না। <br> Column shuld contain data that are of the same type : একটি column এ same type data store করতে হবে। <br> Determine Primary key : set a primary key from table
