
db = db.getSiblingDB("college");

const students = db.aggregation_students;

print("Query execution plan:");

printjson(
    students.find({
        course: "Java"
    }).explain("executionStats")
);
