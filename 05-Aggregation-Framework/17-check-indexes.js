
db = db.getSiblingDB("college");

const students = db.aggregation_students;

print("Existing indexes:");

printjson(students.getIndexes());
