
db = db.getSiblingDB("college");

const students = db.aggregation_students;

// Remove the single-field course index
students.dropIndex("course_1");

print("Course index removed.");

printjson(students.getIndexes());
