
db = db.getSiblingDB("college");

// Student collection
db.lookup_students.drop();

db.lookup_students.insertMany([
    { studentId: 701, name: "Ravi", course: "Java" },
    { studentId: 702, name: "Priya", course: "Python" },
    { studentId: 703, name: "Rahul", course: "Data Science" }
]);

// Results collection
db.student_results.drop();

db.student_results.insertMany([
    { studentId: 701, marks: 85, grade: "A" },
    { studentId: 702, marks: 95, grade: "A+" },
    { studentId: 703, marks: 78, grade: "B" }
]);

print("Student and result collections created.");
