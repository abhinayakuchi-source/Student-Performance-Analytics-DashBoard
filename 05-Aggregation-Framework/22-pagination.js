
db = db.getSiblingDB("college");

const students = db.aggregation_students;

const page = 2;
const pageSize = 2;

const skipRecords = (page - 1) * pageSize;

print("Page: " + page);
print("Page size: " + pageSize);

students.find()
    .sort({ studentId: 1 })
    .skip(skipRecords)
    .limit(pageSize)
    .forEach(doc => printjson(doc));
