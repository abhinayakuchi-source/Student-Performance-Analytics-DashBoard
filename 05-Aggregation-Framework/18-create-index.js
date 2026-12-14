
db = db.getSiblingDB("college");

const students = db.aggregation_students;

// Create ascending index on course
const result = students.createIndex({
    course: 1
});

print("Created index: " + result);

// Display indexes
printjson(students.getIndexes());
