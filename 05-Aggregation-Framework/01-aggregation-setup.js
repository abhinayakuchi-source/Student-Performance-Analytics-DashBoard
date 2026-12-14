
db = db.getSiblingDB("college");

const students = db.aggregation_students;

// This resets only the aggregation practice collection.
students.drop();

students.insertMany([
    {
        studentId: 501,
        name: "Ravi",
        course: "Java",
        city: "Chennai",
        marks: 85
    },
    {
        studentId: 502,
        name: "Priya",
        course: "Python",
        city: "Bangalore",
        marks: 90
    },
    {
        studentId: 503,
        name: "Rahul",
        course: "Java",
        city: "Hyderabad",
        marks: 75
    },
    {
        studentId: 504,
        name: "Sneha",
        course: "Python",
        city: "Chennai",
        marks: 95
    },
    {
        studentId: 505,
        name: "Ananya",
        course: "Data Science",
        city: "Nellore",
        marks: 88
    },
    {
        studentId: 506,
        name: "Arun",
        course: "Java",
        city: "Chennai",
        marks: 80
    }
]);

print("Aggregation practice data inserted.");

print("Total records: " + students.countDocuments());

students.find().forEach(function(doc) {
    printjson(doc);
});
