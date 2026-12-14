
db = db.getSiblingDB("college");

const skills = db.student_skills_practice;

// Resets only this practice collection.
skills.drop();

skills.insertMany([
    {
        studentId: 601,
        name: "Ravi",
        skills: ["Java", "SQL", "HTML"]
    },
    {
        studentId: 602,
        name: "Priya",
        skills: ["Python", "Excel"]
    },
    {
        studentId: 603,
        name: "Rahul",
        skills: ["Java", "MongoDB"]
    }
]);

print("Student skills data inserted.");
print("Total students: " + skills.countDocuments());
