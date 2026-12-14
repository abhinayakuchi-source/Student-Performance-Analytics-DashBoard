
/*
 SHE BUILDS - MONGODB HANDS-ON
 Field, Expression, Regex and Array Operators
 Database: college
 Collection: students_operator_practice
*/

db = db.getSiblingDB("college");

const students = db.students_operator_practice;

// Exercise 5: Students with email field
print("Exercise 5 - Email field exists");
students.find({ email: { $exists: true } }).pretty();

// Exercise 6: Students without email field
print("Exercise 6 - Email field missing");
students.find({ email: { $exists: false } }).pretty();

// Exercise 7: Marks field contains a number
print("Exercise 7 - Numeric marks");
students.find({ marks: { $type: "number" } }).pretty();

// Exercise 8: Names starting with R
print("Exercise 8 - Names starting with R");
students.find({ name: { $regex: "^R" } }).pretty();

// Exercise 9: Names ending with a
print("Exercise 9 - Names ending with a");
students.find({ name: { $regex: "a$" } }).pretty();

// Exercise 10: Marks greater than age
print("Exercise 10 - Marks greater than age");
students.find({
  $expr: { $gt: ["$marks", "$age"] }
}).pretty();

// Exercise 11: Marks divisible by 5
print("Exercise 11 - Marks divisible by 5");
students.find({ marks: { $mod: [5, 0] } }).pretty();

// Exercise 12: Exactly two skills
print("Exercise 12 - Exactly two skills");
students.find({ skills: { $size: 2 } }).pretty();
