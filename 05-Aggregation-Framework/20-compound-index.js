
db = db.getSiblingDB("college");

const students = db.aggregation_students;

const indexName = students.createIndex({
    course: 1,
    city: 1
});

print("Compound index created: " + indexName);

print("\nAll indexes:");
printjson(students.getIndexes());
