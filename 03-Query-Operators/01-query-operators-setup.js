
/*
  SHE BUILDS - MONGODB HANDS-ON
  Module: Query Operators
  Database: college
  Practice collection: students_operator_practice

  Run using mongosh --file
*/

db = db.getSiblingDB("college");

const students = db.students_operator_practice;

// Prevent accidental duplicate insertion when rerunning setup.
// This setup resets ONLY the practice collection.
students.drop();

students.insertMany([
  {
    studentId: 201,
    name: "Ravi",
    age: 21,
    course: "Java",
    city: "Chennai",
    marks: 85,
    email: "ravi@example.com",
    skills: ["Java", "SQL"]
  },
  {
    studentId: 202,
    name: "Priya",
    age: 20,
    course: "Python",
    city: "Bangalore",
    marks: 90,
    skills: ["Python", "Excel"]
  },
  {
    studentId: 203,
    name: "Rahul",
    age: 22,
    course: "Java",
    city: "Hyderabad",
    marks: 75,
    email: "rahul@example.com",
    skills: ["Java", "MongoDB", "SQL"]
  },
  {
    studentId: 204,
    name: "Sneha",
    age: 21,
    course: "Data Science",
    city: "Chennai",
    marks: 85,
    email: "sneha@example.com",
    skills: ["Python", "Power BI", "SQL"]
  },
  {
    studentId: 205,
    name: "Rohan",
    age: 19,
    course: "Java",
    city: "Mumbai",
    marks: 95,
    skills: ["Java", "Python"]
  }
]);

print("Practice records inserted:");
print(students.countDocuments());

print("Practice student records:");
students.find().pretty();
