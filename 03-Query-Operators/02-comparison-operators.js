
/*
  SHE BUILDS - MONGODB HANDS-ON
  Topic: Comparison Operators
  Exercise 1: Find students who scored exactly 85
*/

db = db.getSiblingDB("college");

const students = db.students_operator_practice;

// Exercise 1: Using $eq
print("Students who scored exactly 85 marks:");

students.find({
  marks: { $eq: 85 }
}).pretty();

// Same query using shorthand syntax
print("Using shorthand syntax:");

students.find({
  marks: 85
}).pretty();
