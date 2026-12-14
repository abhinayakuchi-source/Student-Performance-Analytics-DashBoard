
/*
  SHE BUILDS - DATA ANALYTICS
  Module: Data Cleaning
  Database: college
  Collection: data_quality_practice

  This creates intentionally imperfect sample data.
  It does not modify the assignment collections.
*/

db = db.getSiblingDB("college");

const records = db.data_quality_practice;

// This resets only the dedicated practice collection.
records.drop();

records.insertMany([
  {
    studentId: 301,
    name: " Ravi ",
    age: 21,
    course: "Java",
    city: "Chennai",
    marks: 85,
    email: "ravi@example.com"
  },
  {
    studentId: 302,
    name: "Priya",
    age: 20,
    course: "Python",
    city: "Bangalore",
    marks: 90,
    email: null
  },
  {
    studentId: 303,
    name: "Rahul",
    age: 22,
    course: "Java",
    city: "chennai",
    marks: "75",
    email: "rahul@example.com"
  },
  {
    studentId: 304,
    name: "Sneha",
    age: 21,
    course: "Data Science",
    city: "Chennai",
    marks: 85
  },
  {
    studentId: 301,
    name: "Ravi",
    age: 21,
    course: "Java",
    city: "Chennai",
    marks: 85,
    email: "ravi@example.com"
  },
  {
    studentId: 305,
    name: "Ananya",
    age: 19,
    course: "Python",
    city: " Nellore ",
    marks: -10,
    email: "ananya@example.com"
  }
]);

print("Data quality practice records:");
print(records.countDocuments());
records.find().pretty();
