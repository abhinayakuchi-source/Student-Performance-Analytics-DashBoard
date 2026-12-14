
// ============================================
// SHE BUILDS - MONGODB HANDS-ON
// Database: college
// Collection: students
// Topic: CRUD Operations
// ============================================

// Select the college database
db = db.getSiblingDB("college");

// --------------------------------------------
// 1. CREATE - Insert five student records
// Run only when starting with an empty collection.
// --------------------------------------------

/*
db.students.insertMany([
  {
    studentId: 101,
    name: "Ravi",
    age: 21,
    course: "Java",
    city: "Chennai",
    skills: ["Java", "SQL", "HTML"]
  },
  {
    studentId: 102,
    name: "Priya",
    age: 20,
    course: "Python",
    city: "Bangalore",
    skills: ["Python", "Machine Learning"]
  },
  {
    studentId: 103,
    name: "Rahul",
    age: 22,
    course: "Java",
    city: "Hyderabad",
    skills: ["Java", "MongoDB"]
  },
  {
    studentId: 104,
    name: "Sneha",
    age: 21,
    course: "Data Science",
    city: "Chennai",
    skills: ["Python", "Power BI", "SQL"]
  },
  {
    studentId: 105,
    name: "Ananya",
    age: 19,
    course: "Python",
    city: "Nellore",
    skills: ["Python", "Excel"]
  }
]);
*/

// --------------------------------------------
// 2. READ - Display all students
// --------------------------------------------

db.students.find().pretty();

// Find a student using studentId
db.students.find({ studentId: 103 });

// Find students enrolled in Java
db.students.find({ course: "Java" });

// --------------------------------------------
// 3. UPDATE - Update course and city
// Reference examples; do not rerun unnecessarily.
// --------------------------------------------

/*
db.students.updateOne(
  { studentId: 101 },
  { $set: { course: "Data Science" } }
);

db.students.updateOne(
  { studentId: 102 },
  { $set: { city: "Chennai" } }
);
*/

// --------------------------------------------
// 4. DELETE - Delete a student
// Reference example; do not rerun unnecessarily.
// --------------------------------------------

/*
db.students.deleteOne({ studentId: 105 });
*/

// --------------------------------------------
// 5. FINAL VERIFICATION
// --------------------------------------------

print("Total student records:");
print(db.students.countDocuments());

print("Final student records:");
db.students.find().pretty();
