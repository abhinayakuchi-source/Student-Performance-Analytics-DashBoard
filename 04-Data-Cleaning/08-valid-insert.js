db = db.getSiblingDB("college");

db.validated_students.insertOne({
    studentId: 401,
    name: "Arun",
    age: 21,
    marks: 88,
    email: "arun@example.com",
    skills: ["Python", "MongoDB", "SQL"]
});

print("Valid student inserted successfully.");

printjson(
    db.validated_students.findOne({ studentId: 401 })
);