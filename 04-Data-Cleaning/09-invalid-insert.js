db = db.getSiblingDB("college");

db.validated_students.insertOne({
    studentId: 402,
    name: "Priya",
    age: 20,
    marks: 150,
    email: "priya@example.com",
    skills: ["Python", "Excel"]
});